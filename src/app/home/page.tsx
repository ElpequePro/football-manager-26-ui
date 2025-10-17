import { FaUserTie } from "react-icons/fa6";

export default function Home() {
  return (
    <>
      <span className="absolute top-4 left-4 flex gap-2 items-center px-5 py-1 bg-gray-600 text-white text-lg rounded-lg cursor-pointer"><FaUserTie />Edit</span>
      <aside className="w-1/3 h-fit p-4 flex flex-col gap-4 items-center bg-red-500">
        <img src="" alt="logo" />
        <button>Qué hay de nuevo en FM24 </button>
        <button>
          <img src="" alt="" />
          <div>
            <p>ÚLTIMA PARTIDA</p>
            <p>Cargar 'Road To Glory - 2025'</p>
          </div>
        </button>
        <button>
          COMENZAR UNA NUEVA PARTIDA
        </button>
        <button>
          CARGAR PARTIDA
        </button>
        <button>
          UNIRSE A PARTIDA EN LÍNEA
        </button>
        <hr />
        <div>
          <div>
            <button>Preferencias</button>
            <button>Manual</button>
          </div>
          <span>Más...</span>
        </div>
        <img src="" alt="" />
        <button></button>
        <div>
          <p>26.0.0</p>
          <button>Salir</button>
        </div>
      </aside>
    </>
  )
}
