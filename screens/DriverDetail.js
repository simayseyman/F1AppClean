import { ScrollView, View , Text, Image} from "react-native";

export default function DriverDetail({route}){
    const { driver, teamName, teamColor } = route.params;
    return(
        <ScrollView  contentContainerStyle={{ paddingBottom: 40, marginTop:-20}}>
            <View style={{ alignItems: 'center'}}>
                <View style={{height:180, marginBottom:140}}>
                <Image
                source={driver.profileImage}
                style={{
                    width: 250,
                    height: 350,
                    resizeMode: 'contain',
                }}
                />
                </View>

                <Text style={{ 
                color: 'white', 
                fontSize: 28, 
                fontWeight: 'bold' 
                }}>
                {driver.name}
                </Text>

                <Text style={{ 
                color: '#d9d9d9', 
                fontSize: 16, 
                marginTop: 4 
                }}>
                {teamName}
                </Text>

                <Text style={{ 
                color: teamColor, 
                fontSize: 30, 
                fontWeight: 'bold', 
                }}>
                {driver.no} 
                </Text>

            </View>


            <View style={{ 
                marginTop: 20,
                paddingHorizontal: 20,
                gap: 10
            }}>
                
                {/* Row 1 */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                
                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>Date of Birth</Text>
                    <Text style={styles.infoValue}>{driver.age}</Text>
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>Country</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image 
                        source={driver.country}
                        style={{ width: 24, height: 16, marginRight: 6 }}
                    />
                    <Text style={styles.infoValue}>{driver.countryName}</Text>
                    </View>
                </View>
                </View>

                {/* Row 2 */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>Height</Text>
                    <Text style={styles.infoValue}>{driver.height} cm</Text>
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>Weight</Text>
                    <Text style={styles.infoValue}>{driver.weight} kg</Text>
                </View>
                </View>

            </View>

            {/* statisctics */}
            <View style={{ padding: 20 }}>
                <Text style={{color:'white', fontWeight:'bold', fontSize:22}}>STATISTICS</Text>
                <Text style={{color:'white', fontWeight:'bold', fontSize:20}}>Season</Text>

                <View style={{ 
                    marginTop: 10,
                }}>
                    
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    
                    <View style={styles.infoBox}>
                        <Text style={styles.infoTitle}>Season Position</Text>
                        <Text style={styles.infoValue}>{driver.position}</Text>
                    </View>

                    <View style={styles.infoBox}>
                        <Text style={styles.infoTitle}>Season Points</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.infoValue}>{driver.points}</Text>
                        </View>
                    </View>
                    </View>
                </View>
            </View>


            <View style={{marginTop:10, paddingHorizontal:20}}>
                <Text style={{ 
                    color: 'white',
                    fontStyle: 'italic',
                    fontSize: 16,
                }}>
                    "{driver.quote}"
                </Text>

                <Text style={{ 
                    color: '#E10600',
                    marginTop: 5,
                    fontWeight: 'bold',
                    fontSize: 14
                }}>
                    — {driver.name}
                </Text>
            </View>

            {/* BIOGRAPHY */}
            <View style={{ padding: 20 }}>
                <Text style={{ 
                color: 'white', 
                fontSize: 22, 
                fontWeight: 'bold',
                marginBottom: 10
                }}>
                Biography
                </Text>

                <Text style={{ 
                color: '#cccccc', 
                fontSize: 15, 
                lineHeight: 22 
                }}>
                {driver.bio}
                </Text>
            </View>

        </ScrollView>
    );
}

const styles = {
  infoBox: {
    backgroundColor: '#1e1e1e',
    padding: 15,
    borderRadius: 12,
    width: '48%',
    borderTopWidth: 3,
    borderTopColor: '#E10600',
  },
  infoTitle: {
    color: '#888',
    fontSize: 13,
    marginBottom: 4,
  },
  infoValue: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  }
};