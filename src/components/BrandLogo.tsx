import { Coffee } from 'lucide-react-native';
import { Image, StyleSheet, View } from 'react-native';
import { coffeeBrands } from '../data/brands';
import { colors } from '../theme';

export default function BrandLogo({brand,size=48,radius=15}:{brand:string;size?:number;radius?:number}){
  const item=coffeeBrands.find(candidate=>candidate.name===brand);
  return <View style={[s.frame,{width:size,height:size,borderRadius:radius}]}>{item?<Image source={item.logo} style={s.image} resizeMode="cover"/>:<Coffee size={size*.42} color={colors.primary}/>}</View>;
}

const s=StyleSheet.create({
  frame:{overflow:'hidden',backgroundColor:colors.primarySoft,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:colors.line},
  image:{width:'100%',height:'100%'},
});
