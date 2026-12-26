(function(){
  // 阅读进度条
  var prog=document.getElementById('progress');
  function updateProgress(){
    var h=document.documentElement, b=document.body;
    var st=h.scrollTop||b.scrollTop, sh=h.scrollHeight-h.clientHeight;
    prog.style.width=(sh>0?Math.min(100,st/sh*100):0)+'%';
  }
  window.addEventListener('scroll',updateProgress,{passive:true});
  updateProgress();

  // ===== 交互地图 =====
  var mapEl=document.getElementById('chinaMap');
  var infoEl=document.getElementById('mapInfo');
  var regimeData=window.TANGENT_REGIMES||[];
  var group='all';

  // 运行时加载中国地图底图：优先 DataV 公开 GeoJSON（含省界与南海九段线要素）；
  // 若加载失败，则同源复用站内《广东人下南洋路线分析》中已内嵌的底图数据。
  async function loadGeos(){
    try{
      var r=await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json',{cache:'force-cache',referrerPolicy:'no-referrer'});
      if(!r.ok) throw new Error('map data HTTP '+r.status);
      var fc=await r.json(), fs=fc.features||[];
      var mainFs=fs.filter(function(f){return f.properties&&f.properties.name;});
      var jdFs=fs.filter(function(f){return !(f.properties&&f.properties.name);});
      if(mainFs.length<30) throw new Error('map data incomplete');
      return {china:{type:'FeatureCollection',features:mainFs}, nanhai:{type:'FeatureCollection',features:jdFs}};
    }catch(e){
      var r2=await fetch('../down-south/index.html');
      if(!r2.ok) throw e;
      var doc=new DOMParser().parseFromString(await r2.text(),'text/html');
      var c=doc.getElementById('china-data'), n=doc.getElementById('nanhai-data');
      if(!c||!n) throw e;
      return {china:JSON.parse(c.textContent), nanhai:JSON.parse(n.textContent)};
    }
  }

  async function initMap(){
    if(!window.echarts){ infoEl.innerHTML='<p class="mi-tip">地图组件加载失败，请刷新页面重试；正文与图表不受影响。</p>'; return; }
    infoEl.innerHTML='<p class="mi-tip">地图底图加载中…</p>';
    var geos;
    try{ geos=await loadGeos(); }
    catch(e){
      console.warn(e);
      infoEl.innerHTML='<p class="mi-tip">地图底图加载失败，请刷新页面重试；正文与图表不受影响。</p>';
      return;
    }
    try{ echarts.registerMap('china-main',geos.china); echarts.registerMap('china-nanhai',geos.nanhai); }catch(e){ console.warn(e); }
    var chart=echarts.init(mapEl,null,{renderer:'canvas'});
    infoEl.innerHTML='<p class="mi-tip">点击地图上的圆点，查看政权的起止年份、存续时长与起家地。上方按钮可切换类型。</p>';

    function fmtYear(y){ return y<0 ? ('前'+Math.abs(y)) : (''+y); }
    function colorFor(d){ return d.group==='unified' ? '#b58b45' : (d.group==='north' ? '#2f5a78' : '#b8673b'); }
    function labelFor(d){ return d.group==='unified' ? '统一王朝' : (d.group==='north' ? '北方分裂' : '南方分裂'); }

    function showInfo(d){
      var tag=labelFor(d);
      var note=d.note ? '<p class="mi-note">'+d.note+'</p>' : '';
      infoEl.innerHTML='<div class="mi-head">'+d.name+' <span class="mi-tag">'+d.region+' · '+tag+'</span></div>'+
        '<div class="mi-grid">'+
        '<div><span>起止</span><b>'+fmtYear(d.start)+' — '+fmtYear(d.end)+'</b></div>'+
        '<div><span>存续</span><b>'+d.dur+' 年</b></div>'+
        '<div><span>起家地 / 都城</span><b>'+d.capital+'</b></div>'+
        '<div><span>类型</span><b>'+tag+'</b></div>'+
        '</div>'+note;
    }

    function option(){
      var list=regimeData.filter(function(d){return group==='all'||d.group===group;});
      var items=list.map(function(d){
        return {
          name:d.name, value:[d.lon,d.lat,d.dur], raw:d,
          symbol:d.group==='unified'?'diamond':'circle',
          symbolSize: 6 + Math.sqrt(d.dur)*0.95,
          itemStyle:{color:colorFor(d),borderColor:'#fbf7ee',borderWidth:1.2,shadowBlur:6,shadowColor:'rgba(0,0,0,.18)'},
          emphasis:{scale:1.35,itemStyle:{borderColor:'#fff',borderWidth:2}}
        };
      });
      return {
        animationDuration:600,
        backgroundColor:'transparent',
        tooltip:{
          trigger:'item', confine:true, backgroundColor:'rgba(14,28,39,.95)', borderWidth:0,
          textStyle:{color:'#f4eedf',fontSize:12,lineHeight:18},
          extraCssText:'max-width:260px;white-space:normal;border-radius:4px;padding:9px 11px;',
          formatter:function(p){
            if(!p.data||!p.data.raw) return '';
            var d=p.data.raw;
            return '<b style="font-size:13px">'+d.name+'</b><br><span style="color:#d7ccb7">'+fmtYear(d.start)+'—'+fmtYear(d.end)+' · '+d.dur+' 年 · '+d.capital+'</span>';
          }
        },
        geo:[
          {
            map:'china-main', roam:false, zoom:1.0, center:[104.5,36.2],
            boundingCoords:[[73.2,17.5],[135.3,53.8]],
            layoutCenter:['50%','51%'], layoutSize:'146%',
            itemStyle:{areaColor:'#e7e0d0',borderColor:'#f8f4e9',borderWidth:0.9},
            emphasis:{disabled:true}, select:{disabled:true}, label:{show:false}, silent:true, z:0
          },
          {
            map:'china-nanhai', roam:false,
            boundingCoords:[[105,2.6],[125,23.8]],
            layoutCenter:['86%','79%'], layoutSize:'31%',
            itemStyle:{areaColor:'rgba(231,224,208,.55)',borderColor:'#8f8573',borderWidth:0.7},
            emphasis:{disabled:true}, select:{disabled:true},
            label:{show:true,formatter:'南海诸岛',position:'bottom',fontSize:7,color:'#8f8573'},
            silent:true, z:1
          }
        ],
        series:[
          {
            type:'lines', coordinateSystem:'geo', silent:true, zlevel:2,
            lineStyle:{color:'#b58b45',width:1.6,type:'dashed',opacity:.72},
            data:[{coords:[[104.5,33.7],[106.5,33.9],[109,33.9],[111.5,33.5],[114,33.3],[117,33.1],[120.3,33.0]]}]
          },
          {
            type:'scatter', coordinateSystem:'geo', zlevel:3, data:items,
            emphasis:{focus:'self'},
            label:{show:false}
          },
          {
            type:'scatter', coordinateSystem:'geo', silent:true, zlevel:2, symbolSize:1,
            itemStyle:{color:'transparent'},
            label:{show:true,formatter:function(p){return p.name;},fontFamily:'Noto Sans SC',fontWeight:700},
            data:[
              {name:'北方',value:[113.5,42.0],label:{fontSize:18,color:'rgba(47,90,120,.28)',fontWeight:700}},
              {name:'南方',value:[112.8,24.3],label:{fontSize:18,color:'rgba(184,103,59,.32)',fontWeight:700}}
            ]
          }
        ]
      };
    }

    chart.setOption(option());
    chart.on('click',function(p){ if(p.data&&p.data.raw){ showInfo(p.data.raw); } });
    window.addEventListener('resize',function(){ chart.resize(); });

    document.querySelectorAll('.map-btn').forEach(function(btn){
      btn.addEventListener('click',function(){
        group=btn.dataset.group;
        document.querySelectorAll('.map-btn').forEach(function(b){b.setAttribute('aria-pressed',b===btn?'true':'false');});
        chart.setOption(option(),true);
      });
    });
  }

  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',initMap); } else { initMap(); }
})();
