const firebaseConfig = {
  apiKey: "AIzaSyBPUnchRT9b1A7W1iJKBop3mGINnWmcfOs",
  authDomain: "code-editor-eac27.firebaseapp.com",
  databaseURL: "https://code-editor-eac27-default-rtdb.firebaseio.com",
  projectId: "code-editor-eac27",
  storageBucket: "code-editor-eac27.appspot.com",
  messagingSenderId: "155167730762",
  appId: "1:155167730762:web:6f49ee44126a76d77ecab3"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
db.settings({ timestampsInSnapshot:true, merge:true})