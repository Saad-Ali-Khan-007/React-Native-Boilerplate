import { Redirect } from "expo-router";

export default function Index() {
  
  const isSignedIn = false

  if (isSignedIn) {
    return <Redirect href="/(root)/(tabs)/home" />;
  } else {
    return <Redirect href="/(auth)/welcome" />;
  }
}
