import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

type MapMarker={id:string;latitude:number;longitude:number;label:string};
type Props={markers:MapMarker[];onSelect:(id:string)=>void};

const PIN_POSITIONS=[
  {top:'18%',left:'21%'},{top:'30%',left:'62%'},{top:'52%',left:'36%'},{top:'67%',left:'72%'},{top:'75%',left:'17%'},
  {top:'12%',left:'76%'},{top:'43%',left:'78%'},{top:'62%',left:'52%'},{top:'38%',left:'13%'},{top:'79%',left:'61%'},
] as const;

export default function StaticJobMap({markers,onSelect}:Props){
  return <View style={s.map}>
    <Image source={require('../../assets/demo-map.png')} style={s.image} resizeMode="cover"/>
    <View style={[s.placeLabel,{top:'8%',left:'8%'}]}><Text style={s.placeText}>신논현</Text></View>
    <View style={[s.placeLabel,{top:'43%',left:'45%'}]}><Text style={s.placeText}>강남역</Text></View>
    <View style={[s.placeLabel,{top:'72%',left:'75%'}]}><Text style={s.placeText}>역삼</Text></View>
    {markers.slice(0,PIN_POSITIONS.length).map((marker,index)=><Pressable key={marker.id} accessibilityRole="button" accessibilityLabel={`${marker.label} 공고 보기`} onPress={()=>onSelect(marker.id)} style={[s.pin,PIN_POSITIONS[index]]}><Text style={s.pinText}>{index+1}</Text></Pressable>)}
    <View style={s.demoBadge}><Text style={s.demoBadgeText}>예시 지도</Text></View>
  </View>;
}

const s=StyleSheet.create({
  map:{height:350,width:'100%',overflow:'hidden',position:'relative',backgroundColor:'#EEF3FA'},
  image:{position:'absolute',top:0,right:0,bottom:0,left:0,width:'100%',height:'100%'},
  pin:{position:'absolute',width:36,height:36,borderRadius:18,backgroundColor:colors.primary,borderWidth:3,borderColor:'#fff',alignItems:'center',justifyContent:'center',shadowColor:colors.ink,shadowOpacity:.22,shadowRadius:7,shadowOffset:{width:0,height:4},elevation:5,transform:[{translateX:-18},{translateY:-18}]},
  pinText:{fontSize:12,color:'#fff',fontWeight:'900'},
  placeLabel:{position:'absolute',backgroundColor:'rgba(255,255,255,.82)',borderRadius:6,paddingHorizontal:6,paddingVertical:3},
  placeText:{fontSize:9,color:colors.muted,fontWeight:'800'},
  demoBadge:{position:'absolute',right:10,bottom:10,backgroundColor:'rgba(13,15,20,.72)',borderRadius:9,paddingHorizontal:9,paddingVertical:6},
  demoBadgeText:{fontSize:9,color:'#fff',fontWeight:'800'},
});
