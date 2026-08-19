


function App() {
  return (
    <div>
      <h1>Profile Cards Project</h1>
      <ProfileCard />
    </div>
  );
}

function ProfileCard() {
  const profile = [{
    id: 0,
    image: "selfie-simple.jpg",
    name: "Matthew Stafford - 27",
    job: "Self-Employed",
    bio: "English Teacher in Russia"
  },
  {
    id: 1,
    image: "selfie-simple.jpg",
    name: "Matthew Stafford - 30",
    job: "Learning Support Assistant",
    bio: "Working in a SEN School in England"
  },
  {
    id: 2,
    image: "selfie-simple.jpg",
    name: "Matthew Stafford - 33",
    job: "Future Front-End Developer",
    bio: "Working hard to achieve my dream"
  }];
  


  return (
    <>
      {profile.map((profile) => (
        <div className="profile-cards">
        <img src="selfie-simple.jpg" alt="It is me" />
        <p>{profile.name}</p>
        <p>{profile.job}</p>
        <p>{profile.bio}</p>
        </div>
      ))}
    </>
  )

}

export default App;
