import { GoogleGenAI } from "@google/genai";
import { useState } from "react"
import { IoSparkles } from "react-icons/io5";
import { HiClipboard,HiExclamationCircle } from "react-icons/hi";
function App() {
  const [text, setText] = useState("")
  const [summary, setSummary] = useState("")
  const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
      const [copied, setCopied] = useState(false)

        const countWords = (str) => {
          return str.trim().split(/\s+/).filter(word => word.length > 0).length

                  }

                  const countSentence =(str)=>{
                    return str.trim().split(/[.?!]+/).filter(sentence=> sentence.trim().length > 0).length

                  }

const pasteText = async () => {
  try{
    const clipboardText = await navigation.clipboard.readText(); 
    setText(clipboardText);
  }
  catch(error){ 
    console.error("failed to paste: ",error);
    setError("failed to paste from clipboard please ctrl+V to paste text");
  }

}

const summarizeText = async () =>{
  if (!text.trim()){
    setError("Please enter some text to summerize.")
    return;
  }
  if (text.trim().length <50){
    setError("text is too short to summerize.Please enter atleast 50 characters.")
    return;
  }

  setLoading(true);
  setError(null);
  setSummary('');

  try {
    const ai = new GoogleGenAI({
      apiKey: import.meta.env.VITE_GEMINI_API_KEY,
    });

      const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: " Please provide a concise summary of the following text:}\n\n" + text,
  });

  const responseText = response.text;
  console.log("AI Response:", responseText)
  setSummary(responseText)

    
  } catch (err) {
    console.error("Summarization failed", err);
    setError(err.message || "an error occured while summarizing the text.");
    
  } finally{
    setLoading(false);
  }

}
const copyToClipboard = async () =>{
  try {
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false),2000);
  } catch (error) {
    console.error("Failed to copy: ", error);
    setError("Failed to copy to clipboard.Please try again")
    
  }
}

const clearAll = () =>{
  setText("");
  setSummary("");
  setError(null);
  setCopied(false);
}

    return (
    <div data-theme="light"
    className="min-h-screen bg-linear-to-br from-purple-100 via-blue-100 to-pink-100"> 
<div className="container mx-auto px-4 py-12">

<div>
  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-linear-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent flex items-center justify-center gap-3">
     <IoSparkles className="text-purple-600" />AI Text Summarizer
     </h1>
     <p className="text-xl text-base-content/70 font-medium text-center">Power By Google Gemini AI</p>
</div>
<div className="card bg-base-100 show-2xl max-w-5xl mx-auto">
  <div className="card-cody p-8">
    
 <div className="mb-6">

<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
       <label className="text-lg font-semibold">
        📝Enter your text

      </label>
      <div className="=tooltip" data-tip={`${text.length}
      characters`}>
        <div className="badge badge-lg badge-ghost gap-2">
           {countWords(text)} words . {countSentence(text)} sentences
        </div>
      </div>
      <button onClick={pasteText}
       className="btn tn-sm btn-primary gap-2"
       >
        <HiClipboard className="w-4 h-4" /> 
        paste
        </button>
    </div>
  </div>
<textarea className="textarea textarea-primary w-full h-56 text-base"
 placeholder="paste your article, blog post,or any long text here..."
 value={text}
 onChange={(e) => setText(e.target.value)}
></textarea>

</div>
{error && (
  <div className="alert alert-error mb-6">
<HiExclamationCircle className="w-6 h-6"/>
<span>{error}</span>
  </div>
)}
<div className="flex justify-end gap-3 mb-6">
  <button className="btn btn-secondary" onClick={clearAll} disabled={loading}>clear</button>
  <button className="btn btn-primary" onClick={summarizeText} disabled={loading}
  >summarize</button>
</div>
 </div>
 



</div>
      </div>

    );
  
}

export default App