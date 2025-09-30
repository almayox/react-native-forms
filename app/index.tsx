import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
   type Errors = {
  username?: string;
  password?: string;
};
  const [errors, setError] = useState<Errors>({});

  // ========== validate form function ==========
  const validateForm = () => {
    const errors: Errors = {};
    if (!username.trim()) errors.username = "Username is required";
    if (!password.trim()) errors.password = "Password is required";
    setError(errors);
    return Object.keys(errors).length === 0;
  }
    // ========== Handle submitting form function ==========
  const handleSubmit = () => {
    if (validateForm()) {
      // Form is valid, proceed with submission logic
      console.log("Form submitted:", { username, password });
      setUsername("");
      setPassword("");
      setError({});
    } else {
      // Form is invalid, errors are set in state
      console.log("Form has errors:", errors);
    }
  }


  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <View style={styles.formContainer}>
        <Image
        style={styles.image}
          source={require("../assets/images/splash-icon.png")}
        />
        <Text style={styles.userLabel}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          value={username}
          onChangeText={setUsername}
        />
        {
          errors.username ? <Text style={styles.errorText}>{errors.username}</Text> : null
        }
        <Text style={styles.passwordLabel}>Password</Text>
        <TextInput
        style={styles.input}
          secureTextEntry
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
        />
        {
          errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null
        }
        <Pressable onPress={handleSubmit} style={styles.button}>
            <Text style={styles.buttonText}>Login</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#f5f5f5",
  },
  formContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  userLabel: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
  },
  passwordLabel: {
    fontSize: 18,
    marginTop: 20,
    marginBottom: 10,
    fontWeight: "bold",
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  button: { 
    marginTop: 20,
    backgroundColor: "#007BFF",
    borderRadius: 5,
    width: 150,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  buttonText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
   },
  image: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginBottom: 20,
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  },

});