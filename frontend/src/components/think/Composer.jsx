import { useEffect, useState } from "react";
import {
  ArrowUp,
  Mic,
  MicOff,
  Paperclip,
  Volume2,
  VolumeX,
  X,
  Sparkles,
} from "lucide-react";


export default function Composer({
  onSend,
  isLoading,

  voiceTranscript = "",
  interimTranscript = "",

  isListening = false,
  isSpeaking = false,

  voiceSupported = true,
  voiceEnabled = false,

  voiceError = "",

  onVoiceEnabledChange,
  onToggleListening,
  onStopSpeaking,
}) {

  const [message, setMessage] = useState("");


  useEffect(() => {

    if (!voiceTranscript) return;

    setMessage((current) => {

      const separator = current.trim()
        ? " "
        : "";

      return `${current}${separator}${voiceTranscript}`;

    });

  }, [voiceTranscript]);



  function handleSubmit(e) {

    e.preventDefault();

    const text = message.trim();

    if (!text || isLoading)
      return;


    onSend(text);

    setMessage("");

  }



  function handleKeyDown(e) {

    if (e.key === "Enter" && !e.shiftKey) {

      e.preventDefault();

      handleSubmit(e);

    }

  }



  function handleVoiceAction() {

    if (isSpeaking) {

      onStopSpeaking?.();

      return;

    }


    onToggleListening?.();

  }



  return (

    <div className="mx-auto w-full max-w-4xl">


      {/* Voice Status */}

      {(isListening || interimTranscript || voiceError) && (

        <div
          className="
          mb-4
          rounded-2xl
          border
          border-purple-200
          bg-purple-50/70
          px-5
          py-4
          backdrop-blur
          "
        >

          {isListening && (

            <div className="flex items-center gap-3">

              <div
                className="
                flex
                h-3
                w-3
                rounded-full
                bg-red-500
                animate-pulse
                "
              />

              <div>

                <p className="text-sm font-medium text-purple-900">
                  Listening...
                </p>

                <p className="text-sm text-purple-700">

                  {interimTranscript ||
                    "Speak naturally to Neura"}

                </p>

              </div>

            </div>

          )}



          {voiceError && (

            <p className="text-sm text-red-600">

              {voiceError}

            </p>

          )}

        </div>

      )}





      <form onSubmit={handleSubmit}>


        <div
          className={`
          rounded-[32px]
          border
          bg-white/80
          backdrop-blur-xl
          transition-all
          duration-300
          ${
            isListening
            ?
            "border-purple-400 shadow-xl shadow-purple-200"
            :
            "border-slate-200 shadow-[0_15px_50px_rgba(15,23,42,0.08)]"
          }
          `}
        >



          {/* Input */}

          <textarea

            value={message}

            onChange={(e)=>setMessage(e.target.value)}

            onKeyDown={handleKeyDown}

            rows={1}

            placeholder={
              isListening
              ?
              "Listening to you..."
              :
              "Ask Neura anything..."
            }

            disabled={isLoading}

            className="
            max-h-52
            min-h-[70px]
            w-full
            resize-none
            bg-transparent
            px-6
            pt-5
            text-[16px]
            leading-7
            text-slate-800
            outline-none
            placeholder:text-slate-400
            "
          />





          {/* Bottom Actions */}


          <div
            className="
            flex
            items-center
            justify-between
            px-5
            pb-4
            "
          >


            <div className="flex items-center gap-2">



              {/* Attachment */}

              <button

                type="button"

                className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                text-slate-500
                hover:bg-slate-100
                transition
                "

              >

                <Paperclip size={19}/>

              </button>





              {/* Mic */}


              <button

                type="button"

                onClick={handleVoiceAction}

                disabled={!voiceSupported || isLoading}

                className={`
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                transition
                ${
                  isListening
                  ?
                  "bg-red-500 text-white shadow-lg shadow-red-200 animate-pulse"
                  :
                  isSpeaking
                  ?
                  "bg-slate-900 text-white"
                  :
                  "text-slate-500 hover:bg-slate-100"
                }
                `}

              >

                {
                  isSpeaking
                  ?
                  <X size={18}/>
                  :
                  isListening
                  ?
                  <MicOff size={18}/>
                  :
                  <Mic size={18}/>
                }


              </button>






              {/* Voice Reply */}


              <button

                type="button"

                onClick={() =>
                  onVoiceEnabledChange?.(!voiceEnabled)
                }

                className={`
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                transition
                ${
                  voiceEnabled
                  ?
                  "bg-purple-100 text-purple-700"
                  :
                  "text-slate-400 hover:bg-slate-100"
                }
                `}

              >

                {
                  voiceEnabled
                  ?
                  <Volume2 size={18}/>
                  :
                  <VolumeX size={18}/>
                }


              </button>




            </div>





            {/* Send */}

            <button

              type="submit"

              disabled={!message.trim() || isLoading}

              className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-gradient-to-r
              from-indigo-600
              to-purple-600
              text-white
              shadow-lg
              shadow-purple-200
              transition
              hover:scale-105
              disabled:opacity-40
              "

            >

              {
                isLoading
                ?
                <Sparkles
                  size={18}
                  className="animate-spin"
                />
                :
                <ArrowUp size={18}/>
              }


            </button>



          </div>


        </div>



        <p
          className="
          mt-3
          text-center
          text-xs
          text-slate-400
          "
        >

          Neura can make mistakes. Review important information.

        </p>


      </form>


    </div>

  );

}