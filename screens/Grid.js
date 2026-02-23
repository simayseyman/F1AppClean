import React, { useState } from 'react';
import { ScrollView , Text, View, TouchableOpacity, Image} from "react-native";
import { teams } from '../components/data/TEAMS';


export default function Grid({navigation}){
    const [selectedTeam, setSelectedTeam] = useState(null);

    return(
        <ScrollView style={{ flex: 1}}
    contentContainerStyle={{ paddingBottom: 40, paddingTop:20}}>
            {teams.map(team => (
                <View key={team.id} style={{ marginBottom: 20 }}>
                {/* TAKIM BUTONU */}
                <TouchableOpacity
                    style={{
                    backgroundColor: team.color,
                    padding: 15,
                    borderRadius: 10,
                    }}
                    onPress={() => {
                    setSelectedTeam(team.id === selectedTeam ? null : team.id);
                    }}
                >
                    <View style={{flexDirection:'row', alignItems:'center'}}>

                        <View style={{flexDirection:'row', alignItems:'center', width:130}}>
                            <View style={{marginRight: 5}}>
                                <Image
                                source={team.icon}
                                style={{
                                width: 30,
                                height: 30,
                                }}
                                resizeMode='contain'
                            />
                            </View>

                            <Text style={{ color: 'white', fontSize: 18 }}>{team.name}</Text>
                        </View>


                        <View style={{marginLeft:50}}>
                            <Image
                            source={team.car}
                            style={{
                            width: 200,
                            height: 50,
                            }}
                            resizeMode='contain'
                        />
                        </View>


                    </View>
                </TouchableOpacity>

                {/* TAKIMA BASILDIĞINDA SÜRÜCÜLERİ GÖSTER */}
                {selectedTeam === team.id && (
                <View
                    style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 15,
                    }}
                >
                    {team.drivers.map(driver => (
                    <TouchableOpacity
                        key={driver.id}
                        onPress={() =>
                        navigation.navigate('DriverDetail', { driver, teamName: team.name, teamColor: team.color})
                        }
                        style={{ alignItems: 'center'}}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center'}}>
                            <View style={{ marginLeft: 10, marginRight:-10 }}>
                                <View style={{marginRight:-40}}>
                                    <Text style={{ fontSize: 14, color: 'white', fontStyle:'italic' }}>{driver.name.split(' ')[0]}</Text>
                                    <Text style={{ fontSize: 14, color: 'white', fontWeight:'bold' }}>{driver.name.split(' ')[1]}</Text>
                                    <View style={{marginTop:10, marginBottom:30}}><Text style={{ fontSize: 14, color: 'white'}}>{driver.no}</Text></View>
                                    <Image source={driver.country}  style={{width:32, height:22, borderColor:'white', borderWidth:1}} resizeMode='contain'/>
                                </View>

                            </View>
                            <View style={{height:180, overflow: 'hidden', marginBottom:20}}>
                                <Image
                                source={driver.image}
                                style={{
                                    width: 200,
                                    height: 350,
                                    resizeMode: 'contain',
                                }}
                                />
                            </View>

                            {/* <Image
                                source={ driver.image}
                                style={{
                                width: 120,
                                height: 180,
                                borderRadius: 10,
                                }}
                                resizeMode='contain'
                            /> */}

                        </View>
                    </TouchableOpacity>
                    ))}
                </View>
                )}

                </View>
        ))}

        </ScrollView>
    );
}