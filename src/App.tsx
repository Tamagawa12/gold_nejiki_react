import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

const my_poke = [
  { id: 1, name: "みざりー", age: 25 },
  { id: 2, name: "たろう", age: 30 },
];


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header className='pastel_g'>
        <a className='pastel_p'>金ネジキ攻略サイト</a>
        <div></div>
        <p className='pastel_p'>pタグ</p>
      </header>
      <main>
        <div className='container'>
          <div>
          <h1 className="title">Hello World</h1>
          </div>
          <div className='buck_gruond_gray'>
          <select name = "poke1" className='pastel_b'>
            <option value="ラグラージ">ラグラージ</option>
            <option value="ガブリアス">ガブリアス</option>
            <option value="クレセリア">クレセリア</option>
          </select>
          <select name = "poke1" className='pastel_b'>
            <option value="ラグラージ">ラグラージ</option>
            <option value="ガブリアス">ガブリアス</option>
            <option value="クレセリア">クレセリア</option>
          </select>
          <select name = "poke1" className='pastel_b'>
            <option value="ラグラージ">ラグラージ</option>
            <option value="ガブリアス">ガブリアス</option>
            <option value="クレセリア">クレセリア</option>
          </select>
          </div>
          <div>
            <table>
              <tr>
                <th>ポケモン</th>
                <th>型</th>
                <th>わざ</th>
                <th>ダメージ</th>
              </tr>
              <tr>
                <td>ラグラージ</td>
                <td>型1</td>
                <td>たきのぼり</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>ラグラージ</td>
                <td>型1</td>
                <td>じしん</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>ラグラージ</td>
                <td>型1</td>
                <td>れいとうパンチ</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>ラグラージ</td>
                <td>型1</td>
                <td>まもる</td>
                <td>-</td>
              </tr>
              <tr>
                <td>クレセリア</td>
                <td>型1</td>
                <td>サイコキネシス</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>クレセリア</td>
                <td>型1</td>
                <td>れいとうビーム</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>クレセリア</td>
                <td>型1</td>
                <td>シグナルビーム</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>クレセリア</td>
                <td>型1</td>
                <td>つきのひかり</td>
                <td>-</td>
              </tr>
              <tr>
                <td>ガブリアス</td>
                <td>型1</td>
                <td>げきりん</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>ガブリアス</td>
                <td>型1</td>
                <td>じしん</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>ガブリアス</td>
                <td>型1</td>
                <td>かみくだく</td>
                <td>0.00 ~ 99.99</td>
              </tr>
              <tr>
                <td>ガブリアス</td>
                <td>型1</td>
                <td>ほのおのキバ</td>
                <td>0.00 ~ 99.99</td>
              </tr>
            </table>
          </div>
        </div>
      </main>
    </>

  )
}

export default App
