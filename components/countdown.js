import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: '--',
    hours: '--',
    minutes: '--',
    seconds: '--',
  });

  const calculateTimeLeft = () => {
    const now = Date.now();
    const target = new Date(targetDate).getTime();
    const diff = target - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  useEffect(() => {
    // update immediately
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetDate]);

  return (
    <View style={styles.row}>
      <View style={styles.countBox}>
        <Text style={styles.countValue}>{timeLeft.days}</Text>
        <Text style={styles.countLabel}>DAYS</Text>
      </View>

      <View style={styles.countBox}>
        <Text style={styles.countValue}>{timeLeft.hours}</Text>
        <Text style={styles.countLabel}>HRS</Text>
      </View>

      <View style={styles.countBox}>
        <Text style={styles.countValue}>{timeLeft.minutes}</Text>
        <Text style={styles.countLabel}>MIN</Text>
      </View>

      <View style={styles.countBox}>
        <Text style={styles.countValue}>{timeLeft.seconds}</Text>
        <Text style={styles.countLabel}>SEC</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 10,
  },
  countBox: {
    backgroundColor: '#0f0f0f',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    minWidth: 60,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#222',
  },
  countValue: {
    color: 'yellow',
    fontSize: 18,
    fontWeight: 'bold',
  },
  countLabel: {
    color: 'gray',
    fontSize: 10,
    marginTop: 2,
  },
});

export default Countdown;
