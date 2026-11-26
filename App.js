import React, { useMemo, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from 'react-native';

const GREEN = '#D5F43B';
const DARK = '#101820';
const money = n => `TZS ${Number(n).toLocaleString('en-US')}`;

export default function App() {
  const [role, setRole] = useState('Passenger');
  const [pickup, setPickup] = useState('Shinyanga mjini');
  const [destination, setDestination] = useState('Shinyanga Regional Hospital');
  const [vehicle, setVehicle] = useState('Economy');
  const [payment, setPayment] = useState('Cash');
  const [ride, setRide] = useState('idle');
  const [online, setOnline] = useState(false);
  const [commission, setCommission] = useState('15');
  const [farePerKm, setFarePerKm] = useState('1200');
  const [baseFare, setBaseFare] = useState('1500');

  const estimatedFare = useMemo(() => {
    const multiplier = vehicle === 'Comfort' ? 1.5 : vehicle === 'XL' ? 2 : 1;
    return Math.round((Number(baseFare || 0) + 5 * Number(farePerKm || 0)) * multiplier);
  }, [baseFare, farePerKm, vehicle]);

  const Button = ({ title, onPress, secondary=false }) => (
    <TouchableOpacity onPress={onPress} style={[styles.button, secondary && styles.secondaryButton]}>
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{title}</Text>
    </TouchableOpacity>
  );
  const Field = ({ label, value, onChangeText, placeholder }) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} style={styles.input} />
    </View>
  );
  const Card = ({ children }) => <View style={styles.card}>{children}</View>;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={DARK} />
      <View style={styles.header}>
        <View style={styles.brandMark}><Text style={styles.brandMarkText}>iB</Text></View>
        <View style={{flex:1}}>
          <Text style={styles.brand}>iBuka</Text>
          <Text style={styles.tagline}>MOVE SMART. MOVE WITH iBUKA.</Text>
        </View>
        <Text style={styles.market}>SHINYANGA</Text>
      </View>
      <View style={styles.tabs}>
        {['Passenger','Driver','Admin'].map(x => (
          <TouchableOpacity key={x} onPress={() => setRole(x)} style={[styles.tab, role===x && styles.activeTab]}>
            <Text style={[styles.tabText, role===x && styles.activeTabText]}>{x}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {role === 'Passenger' && <>
          <Text style={styles.heading}>Where are we going?</Text>
          <Text style={styles.sub}>Book a ride around Shinyanga.</Text>
          <Card>
            <Field label="PICKUP LOCATION" value={pickup} onChangeText={setPickup} placeholder="Enter pickup" />
            <Field label="DESTINATION" value={destination} onChangeText={setDestination} placeholder="Where to?" />
          </Card>
          <Text style={styles.sectionTitle}>Choose your ride</Text>
          <View style={styles.row}>
            {['Economy','Comfort','XL'].map(x => <TouchableOpacity key={x} onPress={() => setVehicle(x)} style={[styles.vehicle, vehicle===x && styles.selectedVehicle]}>
              <Text style={styles.vehicleIcon}>{x==='XL'?'🚙':'🚗'}</Text><Text style={styles.vehicleName}>{x}</Text>
              <Text style={styles.small}>{x==='Economy'?'Affordable':x==='Comfort'?'Extra comfort':'More space'}</Text>
            </TouchableOpacity>)}
          </View>
          <Text style={styles.sectionTitle}>Payment method</Text>
          <View style={styles.row}>
            {['Cash','M-Pesa','Airtel Money'].map(x => <TouchableOpacity key={x} onPress={() => setPayment(x)} style={[styles.pill, payment===x && styles.selectedPill]}><Text style={styles.pillText}>{x}</Text></TouchableOpacity>)}
          </View>
          <Card>
            <Text style={styles.label}>ESTIMATED FARE · ILLUSTRATIVE 5 KM</Text>
            <Text style={styles.fare}>{money(estimatedFare)}</Text>
            <Button title="Request iBuka ride" onPress={() => setRide('searching')} />
            {ride !== 'idle' && <View style={styles.statusBox}>
              <Text style={styles.sectionTitle}>{ride==='searching'?'Finding your driver':ride==='matched'?'Driver matched':'Trip completed'}</Text>
              <Text style={styles.small}>{pickup} → {destination}</Text>
              {ride==='searching' && <Button title="Simulate driver found" onPress={() => setRide('matched')} secondary />}
              {ride==='matched' && <Button title="Simulate trip completed" onPress={() => setRide('completed')} />}
              {ride==='completed' && <Button title="Book another ride" onPress={() => setRide('idle')} secondary />}
            </View>}
          </Card>
        </>}
        {role === 'Driver' && <>
          <Text style={styles.heading}>Driver centre</Text>
          <Card>
            <Text style={styles.sectionTitle}>Driver availability</Text>
            <Text style={styles.sub}>{online?'You are online and available for demo requests.':'You are currently offline.'}</Text>
            <Button title={online?'Go offline':'Go online'} onPress={() => setOnline(!online)} secondary={!online} />
          </Card>
          {online && <Card>
            <Text style={styles.label}>DEMO RIDE REQUEST</Text>
            <Text style={styles.sectionTitle}>Shinyanga mjini → Regional Hospital</Text>
            <Text style={styles.fare}>{money(5000)}</Text>
            <Button title="Accept demo ride" onPress={() => {}} />
            <Text style={styles.small}>Live dispatch will be connected to the backend in a later milestone.</Text>
          </Card>}
          <Card><Text style={styles.sectionTitle}>Today's earnings</Text><Text style={styles.fare}>{money(0)}</Text><Text style={styles.small}>No live transactions yet.</Text></Card>
        </>}
        {role === 'Admin' && <>
          <Text style={styles.heading}>Admin control centre</Text>
          <Text style={styles.sub}>Demo configuration. Changes are held on this device only.</Text>
          <View style={styles.row}>
            <Card style={styles.metric}><Text style={styles.label}>DRIVERS</Text><Text style={styles.metricValue}>0</Text></Card>
            <Card style={styles.metric}><Text style={styles.label}>PASSENGERS</Text><Text style={styles.metricValue}>0</Text></Card>
          </View>
          <Card>
            <Text style={styles.sectionTitle}>Fare settings</Text>
            <Field label="BASE FARE (TZS)" value={baseFare} onChangeText={setBaseFare} />
            <Field label="PRICE PER KM (TZS)" value={farePerKm} onChangeText={setFarePerKm} />
            <Text style={styles.label}>SAMPLE ECONOMY FARE · 5 KM</Text>
            <Text style={styles.fare}>{money(Number(baseFare||0)+5*Number(farePerKm||0))}</Text>
          </Card>
          <Card>
            <Text style={styles.sectionTitle}>Commission management</Text>
            <Field label="PLATFORM COMMISSION (%)" value={commission} onChangeText={setCommission} />
            <Text style={styles.small}>Example: on a TZS 10,000 completed fare, iBuka receives {money(10000 * (Number(commission||0)/100))} before operating costs.</Text>
          </Card>
          <Card>
            <Text style={styles.sectionTitle}>Market rollout</Text>
            <Text style={styles.body}>Shinyanga · Launch market</Text>
            <Text style={styles.body}>Kahama · Coming next</Text>
          </Card>
        </>}
        <Text style={styles.footer}>iBuka prototype v1.0 · Demo only · Tanzania</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#F4F6F3'},
  header:{backgroundColor:DARK,paddingHorizontal:18,paddingVertical:16,flexDirection:'row',alignItems:'center',gap:12},
  brandMark:{width:44,height:44,borderRadius:12,backgroundColor:GREEN,alignItems:'center',justifyContent:'center'},
  brandMarkText:{fontSize:20,fontWeight:'900',color:DARK},
  brand:{fontSize:22,fontWeight:'900',color:'#FFF'},
  tagline:{fontSize:9,color:'#C5CDD2',letterSpacing:1.1,marginTop:2},
  market:{fontSize:10,fontWeight:'800',color:GREEN},
  tabs:{flexDirection:'row',padding:10,gap:8,backgroundColor:'#FFF'},
  tab:{flex:1,paddingVertical:11,borderRadius:10,alignItems:'center',backgroundColor:'#EEF0EC'},
  activeTab:{backgroundColor:DARK},
  tabText:{fontWeight:'700',color:'#39434A',fontSize:12},
  activeTabText:{color:GREEN},
  content:{padding:16,paddingBottom:35,gap:13},
  heading:{fontSize:25,fontWeight:'900',color:DARK},
  sub:{fontSize:13,color:'#667078',lineHeight:19},
  sectionTitle:{fontSize:16,fontWeight:'800',color:DARK,marginBottom:7},
  card:{backgroundColor:'#FFF',borderRadius:16,padding:15,gap:10,borderWidth:1,borderColor:'#E8EBE5',marginBottom:2},
  field:{gap:5,marginBottom:5},
  label:{fontSize:10,fontWeight:'800',letterSpacing:.7,color:'#68736E'},
  input:{borderWidth:1,borderColor:'#E0E5DE',borderRadius:10,paddingHorizontal:12,paddingVertical:11,fontSize:14,color:DARK,backgroundColor:'#FBFCFA'},
  row:{flexDirection:'row',gap:8},
  vehicle:{flex:1,backgroundColor:'#FFF',borderWidth:1,borderColor:'#E5E8E2',borderRadius:13,padding:10,alignItems:'center',gap:4},
  selectedVehicle:{borderColor:'#9EBB21',borderWidth:2,backgroundColor:'#FAFDEB'},
  vehicleIcon:{fontSize:24},
  vehicleName:{fontSize:12,fontWeight:'800',color:DARK},
  small:{fontSize:10,color:'#77817A',lineHeight:15},
  pill:{paddingVertical:10,paddingHorizontal:12,borderRadius:20,backgroundColor:'#E9ECE7'},
  selectedPill:{backgroundColor:DARK},
  pillText:{fontSize:11,fontWeight:'700',color:DARK},
  fare:{fontSize:26,fontWeight:'900',color:DARK,marginVertical:2},
  button:{backgroundColor:DARK,borderRadius:11,paddingVertical:14,alignItems:'center',marginTop:4},
  buttonText:{color:GREEN,fontWeight:'900',fontSize:13},
  secondaryButton:{backgroundColor:'#EFF2E9',borderWidth:1,borderColor:'#DCE4C5'},
  secondaryButtonText:{color:DARK},
  statusBox:{backgroundColor:'#F4F7EB',padding:12,borderRadius:12,gap:8,marginTop:8},
  metric:{flex:1},
  metricValue:{fontSize:26,fontWeight:'900',color:DARK},
  body:{fontSize:13,color:'#38434A'},
  footer:{textAlign:'center',fontSize:10,color:'#89918B',marginTop:10}
});
