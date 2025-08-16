function loginWithGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  firebase
    .auth()
    .signInWithPopup(provider)
    .then((result) => {
      console.log("User signed in:", result.user);
      // Redirect or store user info
    })
    .catch((error) => {
      console.error("Error:", error);
    });
}
