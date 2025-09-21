import Contenedor from './componentes/Contenedor';
import Head from './componentes/Head';
import moment from 'moment'
import { ToastContainer, toast } from 'react-toastify'
import mifondo from './imagenes/Principal.png'
import infoDjB2B from './imagenes/InfoDj.png'
import infoMarco from './imagenes/InfoMarcos.png'
import fondoPared from './imagenes/FondoPared.png'
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const backgroundImage = `url(${fondoPared})`;

  return (


    <div className='relative h-screen'>
      <Head className="bg-black/90 shadow-lg shadow-black">
      </Head>

      <div className="relative h-full flex flex-col justify-center items-center">
        <img className='w-full h-full  object-cover ' src={mifondo} alt="" />
      </div>
      <div
        style={{ backgroundImage }}
        className="bg-cover h-[900px]">
        <div className='flex flex-col gap-1 items-center shadow-md shadow-black  justify-center bg-black/80 m-b-2.5 m-l-2.5 m-r-2.5 rounded-2xl '>
          <h1
            style={{ fontFamily: 'Next Rust, sans-serif' }}
            className='text-shadow-lg text-shadow-black text-xl text-white font-bold mt-4'
          >
            COMPRA TU ENTRADA
          </h1>
          <button style={{ fontFamily: 'Next Rust, sans-serif' }} onClick={() => { }} className='cursor-pointer font-bold shadow-md shadow-black bg-green-950 text-white py-2 px-4 m-3 rounded'>COMPRAR</button>
        </div>

        <div className='flex flex-col items-center justify-center bg-withe'>
          <Contenedor className="bg-black/70 m-4 ">
            <img className="h-90 rounded-3xl" src={infoDjB2B} alt="" />
          </Contenedor>
          <Contenedor className="bg-black/70 hover:shadow-2xl shadow-black m-4">

            <img className="h-90 rounded-3xl" src={infoMarco} alt="" />
          </Contenedor>
        </div>
      </div>
      <ToastContainer />
    </div >
  );
}

export default App;



