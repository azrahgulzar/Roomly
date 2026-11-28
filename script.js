const database = supabase.createClient(
  "https://ekcfmkzloozfnsnjnfkc.supabase.co",
  "sb_publishable_NwgMTxmDSNW8PUB8DmE5bA_V7C8aotd",
);
const authcontainer = document.querySelector("#auth-container");
const usercontainer = document.querySelector("#user-container");

const linkscreen = document.querySelector("#link");
const signuplink = document.querySelector("#signuplink");
const signinlink = document.querySelector("#signinlink");

const signinlinkbottom = document.querySelector("#signinlink-bottom");
const signuplinkbottom = document.querySelector("#signuplink-bottom");

const signupscreen = document.querySelector("#signupscreen");
const signinscreen = document.querySelector("#signinscreen");

const signupform = document.querySelector("#signupform");
const signupEmailInp = document.querySelector("#signupinp");
const signupPasswordinp = document.querySelector("#passwordinp");
const signupbtn = document.querySelector("#signupbtn");

const signinform = document.querySelector("#signinform");
const signinEmailinp = document.querySelector("#signininp");
const passwordlogin = document.querySelector("#passwordlogin");
const signinbtn = document.querySelector("#signinbtn");

const loginscreen = document.querySelector("#loginscreen");
const loginInputBox = document.querySelector("#input");
let enterbtn = document.querySelector("#enterbtn");
let welcomeheading = document.querySelector(".welcome-heading");
let welcomesubtitle = document.querySelector(".welcome-subtitle");

const chatscreen = document.querySelector("#chatscreen");
const chatInputBox = document.querySelector("#inp");
const sendBtn = document.querySelector("#btn");
const ul = document.querySelector("#list");
const backbtn = document.querySelector("#backbtn");

const signoutbtn = document.querySelector("#signoutbtn");
const logoutConfirm = document.querySelector("#logout-confirm");
const cancelLogout = document.querySelector("#cancel-logout");
const confirmLogout = document.querySelector("#confirm-logout");
const logoutSuccess = document.querySelector("#logout-success");

const roomScreen = document.querySelector("#room");

// const roomButtons = document.querySelectorAll(".roomcard button");
const room1btn = document.querySelector("#room1btn");
const room2btn = document.querySelector("#room2btn");
const room3btn = document.querySelector("#room3btn");
const successMessage = document.querySelector("#sucees");
const successText = document.querySelector("#successText");
const dynamicdiv = document.querySelector("#dynamic-div");
const creatRoomBtn = document.querySelector("#create-room-btn");
const createroomform = document.querySelector("#create-room-form");
const createroomnameinp = document.querySelector("#create-room-nameinp");
const createroompasswordinp = document.querySelector(
  "#create-room-passwordinp",
);
const cancelCreateRoom = document.querySelector("#cancel-create-room");
const createroomformbtn = document.querySelector("#create-room-formbtn");
const privateroom = document.querySelector("#privateroom");
const publicRoom = document.querySelector("#publicRoom");
const passwordshow = document.querySelector("#passwordshow");
const publicRoomsDiv = document.querySelector("#public-rooms");
const privateRoomsDiv = document.querySelector("#private-rooms");
let userName = "";
let selectedRoom = "";
let activeChannel = null;
let timer;
let uid;
let isNewUser = false;
let userLoggedIn = false;
// let currentroom = null;
createroomform.hidden = true;
usercontainer.hidden = true;
signupscreen.hidden = true;
signinscreen.hidden = true;
loginscreen.hidden = true;
chatscreen.hidden = true;
roomScreen.hidden = true;

async function checkUserSession() {
  const { data, error } = await database.auth.getSession();
  if (error) {
    throw new Error(error.message);
  }
  if (data.session !== null) {
    userLoggedIn = true;
    uid = data.session.user.id;
    console.log(data.session.user.id);
    const userData = await database
      .from("users")
      .select("username")
      .eq("id", uid);
    if (userData.error) {
      console.log(userData.error.message);
      return false;
    }

    if (!userData.data || userData.data.length === 0) {
      console.log("User profile not found");
      return false;
    }
    userName = userData.data[0].username;
    return true;
  }
  return false;
}

signuplink.addEventListener("click", function () {
  linkscreen.hidden = true;
  signupscreen.hidden = false;
});

signinlink.addEventListener("click", function () {
  linkscreen.hidden = true;
  signinscreen.hidden = false;
});

signinlinkbottom.addEventListener("click", function () {
  signupscreen.hidden = true;
  signinscreen.hidden = false;
});

signuplinkbottom.addEventListener("click", function () {
  signinscreen.hidden = true;
  signupscreen.hidden = false;
});

signupform.addEventListener("submit", async function (e) {
  e.preventDefault();
  const email = signupEmailInp.value.trim();
  const password = signupPasswordinp.value;

  if (email.trim() === "" || password === "") {
    alert("Please enter both email and password");
    return;
  }

  const { data, error } = await database.auth.signUp({
    email: email,
    password: password,
  });
  if (error) {
    alert("Unable to create your account .Please try again.");

    console.log(error.message);
    return;
  }

  if (!data.session) {
    alert(
      "Your account was created,but no session is available.Please sign in",
    );
    console.log("Session not available");
    return;
  }

  uid = data.session.user.id;
  console.log(uid);
  isNewUser = true;
  signupscreen.hidden = true;
  loginscreen.hidden = false;
  authcontainer.hidden = true;
});

signinform.addEventListener("submit", async function (e) {
  e.preventDefault();
  const email = signinEmailinp.value;
  const password = passwordlogin.value;
  if (email === "" || password === "") {
    alert("not empty");
    return;
  }
  isNewUser = false;
  const { data, error } = await database.auth.signInWithPassword({
    email: email,
    password: password,
  });
  if (error) {
    alert("ot");

    console.log(error.message);
    return;
  }
  const response = await database.auth.getSession();
  if (response.error) {
    alert("error");
    return;
  }
  console.log(response.data);
  uid = response.data.session.user.id;
  console.log(uid);

  const userData = await database
    .from("users")
    .select("username")
    .eq("id", uid);
  if (userData.error) {
    console.log(userData.error.message);
    return;
  }
  if (!userData.data || userData.data.length === 0) {
    console.log("User profile not found");
    return false;
  }
  userName = userData.data[0].username;

  loginInputBox.value = userName;
  loginInputBox.readOnly = true;
  welcomeheading.innerText = "Welcome back!";
  welcomesubtitle.innerText = `Your username is ${userName}`;
  enterbtn.innerText = "Continue";
  signinscreen.hidden = true;
  loginscreen.hidden = false;
  authcontainer.hidden = true;
});
enterbtn.addEventListener("click", async function () {
  if (isNewUser === false) {
    if (loginInputBox.value.trim() !== "") {
      loginscreen.hidden = true;

      usercontainer.hidden = false;
      roomScreen.hidden = false;
      await loadrooms();
    }
  } else {
    if (loginInputBox.value.trim() === "") {
      return;
    }
    userName = loginInputBox.value.trim();
    console.log(userName);
    const { error } = await database
      .from("users")
      .insert({ id: uid, username: userName });
    if (error) {
      console.log(error.message);
      return;
    }
    usercontainer.hidden = false;
    loginscreen.hidden = true;
    roomScreen.hidden = false;
    await loadrooms();

    chatscreen.hidden = true;
  }
  const response = await database
    .from("users")
    .update({ current_room: null })
    .eq("id", uid);

  if (response.error) {
    alert("fail");
  }
});
sendBtn.addEventListener("click", async function () {
  let message = chatInputBox.value.trim();
  if (message === "") {
    return;
  }
  if (activeChannel === null) {
    alert("Please join a room first");
    return;
  }
  const { data, error } = await database
    .from("messages")
    .insert({
      username: userName,
      room_id: selectedRoom,
      message: message,
      user_id: uid,
    })
    .select("created_at");

  if (error) {
    alert("not added");
    return;
  }
  if (!data || data.length === 0) {
    alert("Message saved, but timestamp was not returned");
    return;
  }
  let a = data[0].created_at;
  console.log(a);
  let date = new Date(a);
  console.log(date);
  let time = date.toLocaleTimeString();
  console.log(time);

  activeChannel.send({
    type: "broadcast",
    event: "message_sent",
    payload: {
      text: message,
      user: userName,
      uid: uid,
      time: time,
    },
  });

  createUi({ text: message, time: time, uid: uid });
  chatInputBox.value = "";
});
function createUi(obj) {
  let li = document.createElement("li");
  let messageText = document.createElement("div");
  let messageTime = document.createElement("div");
  let reciverName = document.createElement("div");

  messageText.classList.add("message-text");
  messageTime.classList.add("message-time");
  reciverName.classList.add("reciver-name");

  if (obj.uid === uid) {
    messageText.innerText = obj.text;
    messageTime.innerText = obj.time;
    li.classList.add("sent");
  } else {
    messageText.innerText = obj.text;
    messageTime.innerText = obj.time;
    reciverName.innerText = obj.username;
    li.appendChild(reciverName);
    li.classList.add("recived");
  }
  ul.appendChild(li);
  li.appendChild(messageText);
  li.appendChild(messageTime);
  ul.scrollTop = ul.scrollHeight;
}

signoutbtn.addEventListener("click", async function () {
  logoutConfirm.hidden = false;
});

cancelLogout.addEventListener("click", function () {
  logoutConfirm.hidden = true;
});
confirmLogout.addEventListener("click", async function () {
  clearTimeout(timer);
  if (activeChannel !== null) {
    const result = await database.removeChannel(activeChannel);
    if (result !== "ok") {
      console.log(result);
    }
  }
  const response = await database
    .from("users")
    .update({ current_room: null })
    .eq("id", uid);
  if (response.error) {
    console.log(response.error.message);
    return;
  }
  const { error } = await database.auth.signOut();
  if (error) {
    alert("Unable to logout .Please try again.");
    return;
  }
  logoutConfirm.hidden = true;
  logoutSuccess.hidden = false;
  usercontainer.hidden = true;

  setTimeout(() => {
    logoutSuccess.hidden = true;

    linkscreen.hidden = false;
    authcontainer.hidden = false;
  }, 2000);

  usercontainer.hidden = true;
  signupscreen.hidden = true;
  signinscreen.hidden = true;
  loginscreen.hidden = true;
  chatscreen.hidden = true;
  roomScreen.hidden = true;

  userName = "";
  selectedRoom = "";
  activeChannel = null;

  isNewUser = false;
  userLoggedIn = false;
  ul.innerHTML = "";
  signinEmailinp.value = "";
  passwordlogin.value = "";
});

backbtn.addEventListener("click", async function () {
  if (activeChannel !== null) {
    const status = await database.removeChannel(activeChannel);
    // <yeh removeChannel  ek string return krte ha ></yeh>
    if (status === "ok") {
      console.log("done");
    } else {
      console.log(status);
    }
    activeChannel = null;
  }
  const response = await database
    .from("users")
    .update({ current_room: null })
    .eq("id", uid);
  if (response.error) {
    console.log(response.error.message);
    return;
  }
  selectedRoom = "";
  ul.innerHTML = "";
  chatscreen.hidden = true;
  roomScreen.hidden = false;
  await loadrooms();
});

window.addEventListener("load", async function () {
  userLoggedIn = await checkUserSession();
  if (userLoggedIn === false) {
    userName = "";
    selectedRoom = "";
    activeChannel = null;
    timer;
    uid = null;
    isNewUser = false;
    userLoggedIn = false;
    usercontainer.hidden = true;
    signupscreen.hidden = true;
    signinscreen.hidden = true;
    loginscreen.hidden = true;
    chatscreen.hidden = true;
    roomScreen.hidden = true;
  } else {
    const { data, error } = await database
      .from("users")
      .select("current_room")
      .eq("id", uid);
    if (error) {
      alert("error");
      return;
    }
    console.log(data);
    if (!data || data.length === 0) {
      console.log("user record not found");
      return;
    }
    selectedRoom = data[0].current_room;
    if (selectedRoom === null) {
      usercontainer.hidden = false;
      authcontainer.hidden = true;
      signupscreen.hidden = true;
      signinscreen.hidden = true;
      loginscreen.hidden = true;
      chatscreen.hidden = true;
      roomScreen.hidden = false;
      await loadrooms();
      linkscreen.hidden = true;
      return;
    }
    usercontainer.hidden = false;
    signupscreen.hidden = true;
    signinscreen.hidden = true;
    loginscreen.hidden = true;
    chatscreen.hidden = false;
    roomScreen.hidden = true;
    linkscreen.hidden = true;
    const result = await database
      .from("messages")
      .select("username, message, created_at,user_id")
      .eq("room_id", selectedRoom)
      .order("created_at", { ascending: true });
    if (result.error) {
      alert("failed to fetch chat history ");
      return;
    }
    ul.innerHTML = "";
    result.data.forEach(function (msg) {
      createUi({
        username: msg.username,
        text: msg.message,
        uid: msg.user_id,
        time: new Date(msg.created_at).toLocaleTimeString(),
      });
    });
    activeChannel = database.channel(selectedRoom, {
      config: { private: false },
    });

    activeChannel
      .on("broadcast", { event: "message_sent" }, (payload) => {
        createUi({
          username: payload.payload.user,
          text: payload.payload.text,
          uid: payload.payload.uid,
          time: payload.payload.time,
        });
      })
      .subscribe();
  }
});
privateroom.addEventListener("change", function () {
  passwordshow.hidden = false;
});
publicRoom.addEventListener("change", function () {
  passwordshow.hidden = true;
});
creatRoomBtn.addEventListener("click", function () {
  createroomform.hidden = false;
  chatscreen.hidden = true;
  roomScreen.hidden = true;
});
createroomform.addEventListener("submit", async function (e) {
  let password;
  e.preventDefault();
  if (createroomnameinp.value.trim() === "") {
    return;
  }
  const roomName = createroomnameinp.value.trim();
  let isPrivate;
  if (privateroom.checked) {
    if (createroompasswordinp.value.trim() === "") {
      return;
    } else {
      password = createroompasswordinp.value;
      isPrivate = true;
    }
  } else {
    isPrivate = false;
  }

  const { error } = await database.from("rooms").insert({
    room_name: roomName,
    created_by: uid,
    password_hash: password ?? null,
    is_private: isPrivate,
  });
  if (error) {
    console.log(error.message);
    return;
  }
  createroomform.hidden = true;
  roomScreen.hidden = false;
  await loadrooms();
});
cancelCreateRoom.addEventListener("click", function () {
  createroomform.hidden = true;
  roomScreen.hidden = false;
  createroomnameinp.value = "";
  createroompasswordinp.value = "";
  privateroom.checked = true;
  passwordshow.hidden = false;
});

async function loadrooms() {
  const { data, error } = await database
    .from("rooms")
    .select("room_name,is_private,id,password_hash,created_by");
  if (error) {
    console.log("error");
    return;
  }
  console.log(data);
  publicRoomsDiv.innerHTML = "";
  privateRoomsDiv.innerHTML = "";
  console.log("all rooms: ", data);
  data.forEach(function (el) {
    const card = document.createElement("div");
    card.classList.add("roomcard");

    const heading = document.createElement("h3");
    heading.innerText = el.room_name;

    const description = document.createElement("p");
    description.innerText = `Chat with people in ${el.room_name}`;

    let roombtn = document.createElement("button");
    roombtn.innerText = "Join Room";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-room-btn");

    if (el.created_by === uid) {
      deleteBtn.hidden = false;
    } else {
      deleteBtn.hidden = true;
    }

    card.appendChild(heading);
    card.appendChild(description);
    card.appendChild(roombtn);
    card.appendChild(deleteBtn);

    if (el.is_private === true) {
      privateRoomsDiv.appendChild(card);
    } else {
      publicRoomsDiv.appendChild(card);
    }

    let roomid = el.id;
    roombtn.id = roomid;

    let privacy = el.is_private;
    let password = el.password_hash;
    let creater = el.created_by;

    deleteBtn.addEventListener("click", async function () {
      if (uid !== creater) {
        return;
      }
      if (uid === creater) {
        const response = await database.from("rooms").delete().eq("id", roomid);
        if (response.error) {
          alert("error");
          return;
        }
        await loadrooms();
      }
    });

    roombtn.addEventListener("click", async function () {
      if (privacy === true) {
        let pin = prompt("Enter your password here");
        if (pin === null) {
          return;
        }
        if (pin.trim() === "") {
          alert("Please enter your password here");
          return;
        }
        if (pin !== password) {
          alert("Enter correct password here");
          return;
        }
      }
      selectedRoom = roomid;
      const { error } = await database
        .from("users")
        .update({ current_room: roomid })
        .eq("id", uid);
      if (error) {
        alert("fail");
        return;
      }
      ul.innerHTML = "";
      const response = await database
        .from("messages")
        .select("username, message, created_at,user_id")
        .eq("room_id", selectedRoom)
        .order("created_at", { ascending: true });
      if (response.error) {
        alert("failed to fetch chat history ");
        return;
      }

      response.data.forEach(function (msg) {
        createUi({
          username: msg.username,
          text: msg.message,
          uid: msg.user_id,
          time: new Date(msg.created_at).toLocaleTimeString(),
        });
      });
      if (activeChannel !== null) {
        const status = await database.removeChannel(activeChannel);

        console.log(status);
      }

      activeChannel = null;
      activeChannel = database.channel(roomid, {
        config: { private: false },
      });
      activeChannel
        .on("broadcast", { event: "message_sent" }, (payload) => {
          createUi({
            username: payload.payload.user,
            text: payload.payload.text,
            uid: payload.payload.uid,
            time: payload.payload.time,
          });
        })
        .subscribe((status) => {
          console.log("Room Channel status :", status);
        });

      chatscreen.hidden = false;
      roomScreen.hidden = true;
    });
  });
}
