import { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { Calendar } from 'react-native-calendars';
import Countdown from '../components/countdown';

export default function HomeScreen(){
  const [events, setEvents] = useState({});
  

  useEffect(() => {
    fetch('https://api.jolpi.ca/ergast/f1/2024.json')
      .then(res => res.json())
      .then(data => {
        const races = data.MRData.RaceTable.Races;
        const tempEvents = {};

        races.forEach(race => {
          if (race.FirstPractice) {
            tempEvents[race.FirstPractice.date] = tempEvents[race.FirstPractice.date] || [];
            tempEvents[race.FirstPractice.date].push('P1');
          }
          if (race.SecondPractice) {
            tempEvents[race.SecondPractice.date] = tempEvents[race.SecondPractice.date] || [];
            tempEvents[race.SecondPractice.date].push('P2');
          }
          if (race.ThirdPractice) {
            tempEvents[race.ThirdPractice.date] = tempEvents[race.ThirdPractice.date] || [];
            tempEvents[race.ThirdPractice.date].push('P3');
          }
          if (race.SprintQualifying) {
            tempEvents[race.SprintQualifying.date] = tempEvents[race.SprintQualifying.date] || [];
            tempEvents[race.SprintQualifying.date].push("Sprint Qualifying");
        }
          if (race.Sprint) {
            tempEvents[race.Sprint.date] = tempEvents[race.Sprint.date] || [];
            tempEvents[race.Sprint.date].push("Sprint");
        }
          if (race.Qualifying) {
            tempEvents[race.Qualifying.date] = tempEvents[race.Qualifying.date] || [];
            tempEvents[race.Qualifying.date].push('GP Qualifying');
          }

          tempEvents[race.date] = tempEvents[race.date] || [];
          tempEvents[race.date].push(`GP ${race.Circuit.Location.country}`);
        });

        setEvents(tempEvents);
      });
  }, []);

  return (
    <ScrollView style={{ flex: 1}}
    contentContainerStyle={{ paddingBottom: 40}}>
      <Calendar
      firstDay={1}
        // Günleri özelleştirmek için dayComponent kullanıyoruz
        dayComponent={({ date, state }) => {
          const dayEvents = events[date.dateString] || [];
          return (
            <View style={{ alignItems: 'center', padding: 5, minWidth: 40 }}>
              <Text style={{ color: state === 'disabled' ? 'gray' : 'white', fontWeight: 'bold' }}>
                {date.day}
              </Text>
              {dayEvents.map((ev, i) => (
                <Text key={i} style={{ fontSize: 10, color: 'yellow', textAlign: 'center' }}>
                  {ev}
                </Text>
              ))}
            </View>
          );
        }}
        theme={{
          calendarBackground: '#121212',
          textSectionTitleColor: '#fff',
          dayTextColor: '#fff',
          monthTextColor: '#fff',
        }}
      />


      <View style={{ marginVertical: 20, borderTopWidth: 1, borderTopColor: 'gray' }} />

        <View style={{     padding: 20,
            borderRadius: 12,
            backgroundColor: '#1a1a1a',
            marginHorizontal: 20,
            marginBottom: 20,
            elevation: 5,
            borderWidth: 1,
            borderColor: '#292929',
            shadowColor: '#E10600',
            shadowOpacity: 0.3,
            shadowRadius: 10,}}>
            <Text style={{ color: '#E10600', fontSize: 18, fontWeight: 'bold', marginBottom: 6 }}>
                Next Race
            </Text>            
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 10 }}>
                Abu Dhabi GP – 7 Dec 2025
            </Text>            
            <Countdown targetDate="2025-12-07T13:00:00" />
        </View>

        <Text style={{ color: '#E10600', fontSize: 20, fontWeight: 'bold', marginHorizontal: 20, marginBottom: 10 }}>
            Breaking News
        </Text>

        <View style={{ paddingHorizontal: 20 }}>
 
        <View style={{ backgroundColor: '#1a1a1a', borderRadius: 10, overflow: 'hidden', marginBottom: 20, elevation: 2 }}>
          <Image 
            source={require('../images/lando-oscar.webp')} 
            style={{ width: '100%', height: 200 }} 
            resizeMode="cover"
          />
          <View style={{ padding: 15 }}>
            <Text style={{ color: '#E10600', fontSize: 18, fontWeight: 'bold', marginBottom: 5 }}>Lando Norris & Oscar Piastri Disqualified</Text>
            <Text style={{ color: 'lightgray', fontSize: 14, lineHeight: 20 }}>
              Lando Norris and Oscar Piastri have been disqualified from the Las Vegas Grand Prix, sparking intense debate across the F1 paddock. Max Verstappen now takes the top spot on the podium, potentially reshaping the championship standings as the season reaches its climax.
            </Text>
            <Text style={{ color: 'gray', fontSize: 12, marginTop: 10 }}>Nov 27, 2025</Text>
          </View>
        </View>


        <View style={{ backgroundColor: '#1a1a1a', borderRadius: 10, overflow: 'hidden', marginBottom: 20, elevation: 2 }}>
            <Image 
            source={require('../images/lewis-hamilton.jpg')} 
            style={{ width: '100%', height: 200}} 
            resizeMode="cover"
          />
          <View style={{ padding: 15 }}>
            <Text style={{ color: '#E10600', fontSize: 18, fontWeight: 'bold', marginBottom: 5 }}>Ferrari in Turmoil</Text>
            <Text style={{ color: 'lightgray', fontSize: 14, lineHeight: 20 }}>
              Ferrari has been struggling this season, with inconsistent performances and strategic errors impacting their championship hopes. Lewis Hamilton has also faced a challenging run, failing to secure podium finishes in recent races. Charles Leclerc and his teammate face pressure as the team seeks solutions for upcoming Grand Prix events.
            </Text>
            <Text style={{ color: 'gray', fontSize: 12, marginTop: 10 }}>Nov 27, 2025</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

