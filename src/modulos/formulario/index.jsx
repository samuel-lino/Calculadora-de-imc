import { useState } from "react";
import './style.css'

function Formulario(){
    const [altura, setaltura] = useState(0)
    const [peso, setpeso] = useState(0)
    const [imc, setimc] = useState(0.0)
    const [calculou, setcalculou] = useState(false)
    const mensagem = () =>{
        if(imc < 18.5)return 'Você esta abaixo do peso!';
        if(imc >= 18.5 && imc <= 24.9)return 'Seu peso esta normal!';
        if(imc >= 25 && imc <= 29.9)return 'Você esta com sobrepeso!';
        if(imc >= 30 && imc <= 39.9)return 'Você esta com obesidade!';
        if(imc >= 40)return 'Você esta com obesidade grave!';
    }
    const corImc = () =>{
        if(imc < 18.5)return 'abaixo-peso';
        if(imc >= 18.5 && imc <= 24.9)return 'normal';
        if(imc >= 25 && imc <= 29.9)return 'sobrepeso';
        if(imc >= 30 && imc <= 39.9)return 'obesidade';
        if(imc >= 40)return 'obesidade-grave';
    }
    return(
        <>
        <header>
            <h1>Calculadora de IMC</h1>
        </header>
        <div>
        <input type="number" placeholder="Digite o seu peso" onBlur={(e)=>{setpeso(e.target.value)}} />
        <input type="number" placeholder="Digite a sua altura" onBlur={(e)=>{setaltura(e.target.value)}}/>
        <button onClick={()=>{setimc(peso/(altura*altura))
            setcalculou(true)
        }}>Calcular</button>
        {calculou &&(
            <>
            <h3 className={corImc()}>Seu IMC é {imc.toFixed(2)}</h3>
            <h3 className={corImc()}>{mensagem()}</h3>
            </>
        )}
        </div>
        </>
    )
}

export default Formulario