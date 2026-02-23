import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity } from 'react-native';
import { circuits } from '../components/data/circuits';

export default function Circuits() {
  const [selectedCircuit, setSelectedCircuit] = useState(null);

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 10, paddingVertical:20 }}>
        <View style={{alignItems:"center", marginBottom:10}}>
            <Text style={{color:"white", fontSize:20, fontWeight:'bold', fontFamily: 'Helvetica'}}>2025 FIA FORMULA ONE WORLD CHAMPIONSHIP CIRCUITS</Text>
        </View>
      {circuits.map(circuit => (
        <View key={circuit.id} style={{ marginBottom: 20 }}>
          {/* Circuit butonu */}
          <TouchableOpacity
            onPress={() => setSelectedCircuit(selectedCircuit === circuit.id ? null : circuit.id)}
            style={{
              backgroundColor: '#1a1a1a',
              borderRadius: 10,
            }}
          >
            <Image
              source={circuit.image}
              style={{ width: '100%', height: 150 }}
              resizeMode="contain"
            />
            
            <Text style={{ color: 'white', fontSize: 18, paddingLeft: 10, paddingTop:10 }}>{circuit.name}</Text>
            <Text style={{ color: 'white', fontSize: 13, paddingLeft:10, paddingBottom:10 }}>{circuit.country}</Text>
            
          </TouchableOpacity>

          {/* Açıldığında detaylar */}
          {selectedCircuit === circuit.id && (
            <View style={{ backgroundColor: '#2b2525', padding: 15, borderRadius: 10, marginTop: 5 }}>
                <View style={{borderColor: "#1a1a1a", borderWidth:1, backgroundColor:"#1a1a1a", padding:10, borderRadius:10, alignItems:'center', justifyContent:'center'}}>
                    <Text style={{ color: 'white' }}>Circuit Length</Text>
                    <Text style={{ color: 'white', fontWeight:'bold', fontSize:20 }}>{circuit.length}</Text>
                </View>

                <View style={{flexDirection:'row', gap:10}}>
                    <View style={{borderColor: "#1a1a1a", borderWidth:1, backgroundColor:"#1a1a1a", padding:10, borderRadius:10, alignItems:'center', width:175, marginTop:10, justifyContent:'center'}}>
                        <Text style={{ color: 'white' }}>First Grand Prix:</Text>
                        <Text style={{ color: 'white', fontWeight:'bold', fontSize:20 }}>{circuit.firstGP}</Text>
                    </View>

                    <View style={{borderColor: "#1a1a1a", borderWidth:1, backgroundColor:"#1a1a1a", padding:10, borderRadius:10, alignItems:'center', width:175, marginTop:10, justifyContent:'center'}}>
                        <Text style={{ color: 'white' }}>Number of Laps</Text>
                        <Text style={{ color: 'white', fontWeight:'bold', fontSize:20 }}>{circuit.laps}</Text>
                    </View>

                </View>

                <View style={{flexDirection:'row', gap:10}}>
                    <View style={{borderColor: "#1a1a1a", borderWidth:1, backgroundColor:"#1a1a1a", padding:10, borderRadius:10, alignItems:'center', width:175, marginTop:10, justifyContent:'center'}}>
                        <Text style={{ color: 'white' }}>
                            Fastest lap time
                        </Text>                        
                        <Text style={{color: 'white', fontWeight:'bold', fontSize:20 }}>
                           {circuit.fastestLapTime}
                        </Text>
                        <Text style={{ color: 'white' }}>
                            {circuit.fastestLapDriver}, {circuit.fastestLapYear}
                        </Text>
                    </View>

                    <View style={{borderColor: "#1a1a1a", borderWidth:1, backgroundColor:"#1a1a1a", padding:10, borderRadius:10, alignItems:'center', width:175, marginTop:10, justifyContent:'center'}}>
                       <Text style={{ color: 'white' }}>Race Distance</Text>
                       <Text style={{color: 'white', fontWeight:'bold', fontSize:20}}>{circuit.RaceDistance}</Text>
                    </View>

                </View>

            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}
