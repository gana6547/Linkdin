
import CreatePost from './components/createPost';
import { LeftSideBarComponent } from './components/LeftSideBarComponent';
import { MiddleSideComponent } from './components/MiddleSideComponent';
import { RightSideBarComponent } from './components/RightSideBarComponent';
import { Skeleton } from './components/Skeleton';
import { TopBar } from './components/TopBar';


function App() {

  return (
      <>
          <TopBar/>
          <div style={{display:"flex", marginLeft:"20vw", marginRight:"20vw"}} >
                  <div style={{flex:1}}>
                    <LeftSideBarComponent/>
                  </div>
                  <div style={{flex:3}}>
                    <Skeleton/>
                    {/* <CreatePost/>
                    <MiddleSideComponent/> */}
                  </div>
                  <div style={{flex:1}}>
                    <RightSideBarComponent/>
                  </div>

        </div>
      </>
  )
}

export default App
