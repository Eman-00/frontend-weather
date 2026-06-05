import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  Pressable, 
  StyleSheet, 
  Alert, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView 
} from "react-native";
import axios from "axios";
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/authSlice';

export default function SignupScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  const router = useRouter(); 
  const dispatch = useDispatch();

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setLoading(true);
    try {
  await axios.post("http://192.168.100.164:5000/api/auth/signup", { name, email, password });
  
  Alert.alert("Success", "Account Created! Now login.");
  
  router.replace('/'); 
  
}catch (error) {
      console.log("Signup Error Details:", error.response?.data || error.message);
      Alert.alert("Error", "Signup Failed: " + (error.response?.data?.message || "Check Server"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>SIGN UP!</Text>

          <TextInput 
            placeholder="Full Name" 
            style={styles.input} 
            value={name} 
            onChangeText={setName} 
            placeholderTextColor="#aaa"
          />
          <TextInput 
            placeholder="Email Address" 
            style={styles.input} 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none"
            placeholderTextColor="#aaa"
          />
          <TextInput 
            placeholder="Password" 
            style={styles.input} 
            secureTextEntry 
            value={password} 
            onChangeText={setPassword} 
            placeholderTextColor="#aaa"
          />
          
          <Pressable 
            onPress={handleSignup}
            disabled={loading}
            style={({ pressed }) => [
              styles.btn,
              { opacity: pressed ? 0.7 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }
            ]}
          >
            <Text style={styles.btnText}>{loading ? "Creating..." : "Create Account"}</Text>
          </Pressable>

          <Pressable onPress={() => router.replace('/')} style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? <Text style={styles.linkText}>Log In</Text></Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f7f6",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 25,
    width: "100%",
    maxWidth: 450,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111",
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    backgroundColor: "#f9f9f9",
    padding: 18,
    marginBottom: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    fontSize: 16,
  },
  btn: {
    backgroundColor: "#2196F3",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    width: "100%",
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    marginTop: 20,
    alignItems: "center",
  },
  footerText: {
    color: "#666",
  },
  linkText: {
    color: "#2196F3",
    fontWeight: "bold",
  },
});