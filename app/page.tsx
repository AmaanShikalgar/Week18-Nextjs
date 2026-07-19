export default function Home() {
  return (
    <div>
      <div>
      <Button>Signin</Button>
      <Button>Signup</Button>
      </div>
    </div>
  );
}

function Button ({children}){
  return <button>{children}</button>
}