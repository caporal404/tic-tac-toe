/* eslint-disable react/prop-types */

import { useEffect } from "react"

const RestartPopup = ({ winner, onRestart = f => f }) => {
  useEffect(() => console.log(winner))
  return (
    <div className='restart-popup'>
      <div className="body">
        {winner ?
          <>
            <p className="title">Winner</p>
            <p className="content">{winner}</p>
          </> :
          <p className="title">Match Nul</p>
        }
      </div>

      <button className="btn-restart" onClick={onRestart}>
        Recommencer
      </button>
    </div>
  )
}

export default RestartPopup