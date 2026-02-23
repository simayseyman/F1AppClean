
import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image} from "react-native";
import { Picker } from '@react-native-picker/picker';
import { teams } from "../components/data/TEAMS";
import { australia} from "../components/data/races/australia";
import { bahrain} from "../components/data/races/bahrain";
import { saudiArabian} from "../components/data/races/saudiArabian";
import { austria} from "../components/data/races/austria";
import { azerbaijan} from "../components/data/races/azerbaijan";
import { belgium} from "../components/data/races/belgium";
import { brazil} from "../components/data/races/brazil";
import { britain} from "../components/data/races/britain";
import { canada} from "../components/data/races/canada";
import { china} from "../components/data/races/china";
import { dutch} from "../components/data/races/dutch";
import { hungary} from "../components/data/races/hungary";
import { imola} from "../components/data/races/imola";
import { italy} from "../components/data/races/italy";
import { japan} from "../components/data/races/japan";
import { lasVegas} from "../components/data/races/lasvegas";
import { mexico} from "../components/data/races/mexico";
import { miami} from "../components/data/races/miami";
import { monaco} from "../components/data/races/monaco";
import { qatar} from "../components/data/races/qatar";
import { singapore} from "../components/data/races/singapore";
import { spain} from "../components/data/races/spain";
import { us} from "../components/data/races/us";

const racesData = {
  "Australia": australia,
  "Bahrain": bahrain,
  "Saudi Arabia": saudiArabian,
  "Qatar": qatar,
  "Austria": austria,
  "Azerbaijan": azerbaijan,
  "Belgium": belgium,
  "Brazil": brazil,
  "Britain": britain,
  "Canada": canada,
  "China": china,
  "Netherlands": dutch,
  "Hungary": hungary,
  "Emilia-Romagna": imola,
  "Italy": italy,
  "Japan": japan,
  "Las Vegas": lasVegas,
  "Mexico": mexico,
  "Miami": miami,
  "Monaco": monaco,
  "Singapore": singapore,
  "Spain": spain,
  "United States": us,

};

export default function Standings() {
  const [activeTab, setActiveTab] = useState("races"); // races | drivers | teams
  const [selectedRace, setSelectedRace] = useState("Qatar");

  // ------------------- DRIVERS -------------------
  const allDrivers = teams.flatMap(team =>
    team.drivers.map(driver => ({
      ...driver,
      teamColor: team.color,
      teamName: team.name,
    }))
  );
  const sortedDrivers = allDrivers.sort((a, b) => b.points - a.points);

  // ------------------- TEAMS -------------------
  const sortedTeams = teams
    .map(team => ({
      ...team,
      totalPoints: team.drivers.reduce((sum, d) => sum + d.points, 0),
    }))
    .sort((a, b) => b.totalPoints - a.totalPoints);

  // ------------------- SELECTED RACE -------------------
  const selectedRaceData = racesData[selectedRace];

  return (
    <View style={{ flex: 1 }}>
      {/* ÜST SEKME MENÜSÜ */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          paddingVertical: 15,
          borderBottomWidth: 1,
          borderColor: "#333",
          backgroundColor: "#1a1a1a",
        }}
      >
        {["races", "drivers", "teams"].map(tab => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
            <Text
              style={{
                color: activeTab === tab ? "#E10600" : "#ccc",
                fontSize: 16,
                fontWeight: "bold",
              }}
            >
              {tab.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* ---------------- RACES ---------------- */}
        {activeTab === "races" && (
          <>
            {/* Dropdown / Option */}
            <View style={{ margin: 15, borderWidth: 1, borderColor: "#555", borderRadius: 8 }}>
              <Picker
                selectedValue={selectedRace}
                onValueChange={(itemValue) => setSelectedRace(itemValue)}
                style={{ color: "white" }}
              >
                {Object.keys(racesData).map(race => (
                  <Picker.Item key={race} label={race} value={race} />
                ))}
              </Picker>
            </View>

            {/* GP Başlığı */}
            <View style={{ flexDirection: "row", alignItems: "center", marginLeft: 15, marginBottom: 10 }}>
              <View style={{ width: 4, height: 28, backgroundColor: "red", borderRadius: 2, marginRight: 10 }} />
              <Text style={{
                color: "white",
                fontSize: 24,
                fontWeight: "900",
                letterSpacing: 1.5,
                textTransform: "uppercase",
                width: '100%',
                paddingRight:10
              }}>
                {selectedRaceData?.race || "Select a GP"}
              </Text>
            </View>

            {/* Header */}
          <View style={{
            flexDirection: "row",
            alignItems: "center",
            marginHorizontal: 15,
            marginBottom: 5,
          }}>
            <Text style={{ width: 40, color: "#ccc", fontWeight: "bold", textAlign: "center" }}>POS.</Text>
            <Text style={{ width: 120, marginRight: 40, color: "#ccc", fontWeight: "bold", marginLeft:10 }}>DRIVER</Text>
            <Text style={{ width: 100, marginRight: 25, color: "#ccc", fontWeight: "bold" }}>TIME/RETIRED</Text>
            <Text style={{ color: "#ccc", fontWeight: "bold"}}>PTS.</Text>
          </View>


            {/* SÜRÜCÜLER */}
            {selectedRaceData?.results?.map((driver, index) => (
              <View key={driver.driverId} style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#2b2525",
                paddingVertical: 12,
                marginHorizontal: 15,
                marginBottom: 10,
                borderRadius: 10,
                height:90
              }}>
                <Text style={{ color: "white", fontSize: 20, fontWeight: "bold", width: 40, textAlign: "center" }}>
                  {driver.position}
                </Text>

                <View style={{ width: 5, height: 45, backgroundColor: "#E10600", borderRadius: 2, marginRight: 10 }} />

                <View style={{width:120, marginRight:40 }}>
                  <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>{driver.driverName}</Text>
                  <Text style={{ color: "#ccc", fontSize: 13 }}>{driver.team}</Text>
                </View>

                <Text style={{ color: "#ccc", fontSize: 13, marginRight:25, width:100 }}>{driver.time}</Text>


                <Text style={{ color: "white", fontSize: 18, fontWeight: "bold"}}>
                  {driver.points}
                </Text>
              </View>
            ))}
          </>
        )}

        {/* ---------------- DRIVERS ---------------- */}
        {activeTab === "drivers" && (
          <>
            <View style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 30,
              marginLeft: 15,
              marginBottom: 10,
            }}>
              <View style={{ width: 4, height: 28, backgroundColor: "red", borderRadius: 2, marginRight: 10 }} />
              <Text style={{
                color: "white",
                fontSize: 24,
                fontWeight: "900",
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}>Driver Standings</Text>
            </View>

            {sortedDrivers.map((driver, index) => (
              <View key={driver.id} style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#2b2525",
                paddingVertical: 12,
                marginHorizontal: 15,
                marginBottom: 10,
                borderRadius: 10,
              }}>
                <Text style={{ color: "white", fontSize: 20, fontWeight: "bold", width: 40, textAlign: "center" }}>
                  {index + 1}
                </Text>

                <View style={{ width: 5, height: 45, backgroundColor: driver.teamColor, borderRadius: 2, marginRight: 10 }} />

                <Image source={driver.image} style={{ width: 60, height: 90, resizeMode: "contain", marginRight: 10 }} />

                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>{driver.name}</Text>
                  <Text style={{ color: "#ccc", fontSize: 13 }}>{driver.teamName}</Text>
                </View>

                <Text style={{ color: "white", fontSize: 18, fontWeight: "bold", marginRight: 15 }}>{driver.points}</Text>
              </View>
            ))}
          </>
        )}

        {/* ---------------- TEAMS ---------------- */}
        {activeTab === "teams" && (
          <>
            <View style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 30,
              marginLeft: 15,
              marginBottom: 10,
            }}>
              <View style={{ width: 4, height: 28, backgroundColor: "red", borderRadius: 2, marginRight: 10 }} />
              <Text style={{
                color: "white",
                fontSize: 24,
                fontWeight: "900",
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}>Constructor Standings</Text>
            </View>

            {sortedTeams.map((team, index) => (
              <View key={team.id} style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#2b2525",
                paddingVertical: 12,
                marginHorizontal: 15,
                marginBottom: 10,
                borderRadius: 10,
              }}>
                <Text style={{ color: "white", fontSize: 20, fontWeight: "bold", width: 40, textAlign: "center" }}>
                  {index + 1}
                </Text>

                <Image source={team.icon} style={{ width: 40, height: 40, marginRight: 10 }} resizeMode="contain" />

                <Text style={{ flex: 1, color: "white", fontSize: 16 }}>{team.name}</Text>

                <Text style={{ color: "white", fontSize: 18, fontWeight: "bold", marginRight: 15 }}>{team.totalPoints}</Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}
