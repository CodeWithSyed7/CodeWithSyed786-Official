import { useEffect, useState } from "react";
import { initAnalytics } from "../lib/analytics";
// Analytics loads only on Accept. Decline = no GA request at all.
export default function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(!localStorage.getItem("cookie-consent")); } catch {} }, []);
  if (!show) return null;
  const choose = (v) => { try { localStorage.setItem("cookie-consent", v); } catch {} setShow(false); if (v === "accepted") initAnalytics(); };
  return (<div role="dialog" aria-label="Cookie consent" style={{position:"fixed",left:16,right:16,bottom:16,zIndex:9999,background:"#17191D",color:"#FAFAF8",padding:16,borderRadius:12,maxWidth:560,margin:"0 auto"}}>
    <p style={{margin:"0 0 12px"}}>We use cookies only to understand visits and improve this site. See <a href="#privacy" style={{color:"#9db9ff",textDecoration:"underline",textUnderlineOffset:3}}>Privacy Policy</a>.</p>
    <button onClick={() => choose("accepted")}>Accept</button>{" "}
    <button onClick={() => choose("declined")}>Decline</button></div>);
}
