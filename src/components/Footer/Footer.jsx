import React, { useState } from "react";
import "./Footer.css";

export default function Footer() {

    const year = new Date().getFullYear();

    const [supportOpen, setSupportOpen] = useState(false);
    const [amount, setAmount] = useState(100);

const [customAmount, setCustomAmount] = useState("");

const [loading, setLoading] = useState(false);

const [copied, setCopied] = useState(false);

    return (

        <footer
    id="contact"
    className="nex-footer"
>

            <div className="nex-footer-divider"></div>

            <div className="nex-footer-container">

                <div className="nex-footer-top">

<div className="nex-footer-brand">

                        <span className="nex-footer-tag">

                            AI • DESIGN • INNOVATION

                        </span>

                        <h2 className="nex-footer-logo">

                            NEXORA

                        </h2>

                        <h3 className="nex-footer-credit">

                            Designed & Developed
                            <br />
                            by Krish Sahu

                        </h3>

                        <p>

                            Building the future of AI with premium
                            design, intelligent experiences and
                            seamless human interaction.

                        </p>

                    </div>

                    <div className="nex-footer-contact">

                        <h4>

                            Contact

                        </h4>

                        <a href="mailto:krishsahu9179s@gmail.com?subject=Hello%20Krish">

                            krishsahu9179s@gmail.com

                        </a>

                        <a href="mailto:krishsahu9179@icloud.com?subject=Hello%20Krish">

                            krishsahu9179@icloud.com

                        </a>

                        <a
                            href="https://instagram.com/krishsahu75"
                            target="_blank"
                            rel="noreferrer"
                        >

                            @krishsahu75

                        </a>

                    </div>

                </div>

                <div className="nex-footer-bottom">

                    <div className="nex-footer-copy">

                        <p>

                            © {year} NEXORA

                        </p>

                        <span>

                            Made with ❤️ in India

                        </span>

                    </div>

                    <div className="nex-footer-actions">

                        <button
                            className="nex-support-btn"
                            onClick={() => setSupportOpen(true)}
                        >

                            ☕ Support the Journey ❤️

                        </button>

                        <button
                            className="nex-top-btn"
                            onClick={() =>
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                })
                            }
                        >

                            ↑ Back To Top

                        </button>

                    </div>

                </div>

            </div>

            {

                supportOpen && (

                    <div
                        className="nex-support-overlay"
                        onClick={() => setSupportOpen(false)}
                    >

                        <div
                            className="nex-support-modal"
                            onClick={(e) => e.stopPropagation()}
                        >

                            <button
    className="nex-support-close"
    onClick={() => setSupportOpen(false)}
>

    ✕

</button>

<div className="nex-support-header">

    <div className="nex-coffee">

        ☕

    </div>

    <h2>

        Buy Me a Coffee

    </h2>

    <p>

        Support the Journey ❤️

    </p>

</div>

<div className="nex-support-grid">

<button
className={`nex-support-card ${amount===20?"active":""}`}
onClick={()=>{
setAmount(20);
setCustomAmount("");
}}
>

<span>☕</span>

<strong>₹20</strong>

<small>Small Coffee</small>

</button>

<button
className={`nex-support-card ${amount===50?"active":""}`}
onClick={()=>{
setAmount(50);
setCustomAmount("");
}}
>

<span>☕</span>

<strong>₹50</strong>

<small>Medium Coffee</small>

</button>

<button
className={`nex-support-card ${amount===100?"active":""}`}
onClick={()=>{
setAmount(100);
setCustomAmount("");
}}
>

<span>☕</span>

<strong>₹100</strong>

<small>Large Coffee</small>

</button>

<button
className={`nex-support-card ${amount===200?"active":""}`}
onClick={()=>{
setAmount(200);
setCustomAmount("");
}}
>

<span>☕</span>

<strong>₹200</strong>

<small>Power Boost</small>

</button>

<button
className={`nex-support-card nex-support-legend ${amount===300?"active":""}`}
onClick={()=>{
setAmount(300);
setCustomAmount("");
}}
>

<span>☕</span>

<strong>₹300</strong>

<small>Legend Support</small>

</button>

</div>
<div className="nex-support-custom">

    <label>

        Other Amount

    </label>

<input
type="number"
min="20"
step="10"
placeholder="Enter Amount"
value={customAmount}
onChange={(e)=>{

setCustomAmount(e.target.value);

setAmount(Number(e.target.value)||0);

}}
/>

</div>

<div className="nex-support-text">

    <h3>

        ❤️

    </h3>

    <p>

        Every contribution helps
        <br />

        <strong>NEXORA</strong> grow.

    </p>

    <span>

        Made with ❤️ in India

    </span>

</div>

<div className="nex-support-buttons">

    <button

className="nex-pay-btn"

onClick={()=>{

const finalAmount=customAmount||amount;

if(finalAmount < 20){

alert("Minimum amount is ₹20");

return;

}
setLoading(true);

const upi=

`upi://pay?pa=krishsahu8827@ybl&pn=NEXORA&am=${finalAmount}&tn=Support%20the%20Journey&cu=INR`;

setTimeout(()=>{

window.location.href=upi;

setLoading(false);

},700);

}}

>

{

loading

?

"Opening UPI..."

:

"Continue to Payment →"

}

</button>

    <button

className="nex-copy-btn"

onClick={()=>{

navigator.clipboard.writeText(

"krishsahu8827@ybl"

);

setCopied(true);

setTimeout(()=>{

setCopied(false);

},2000);

}}

>

{

copied

?

"✓ UPI Copied"

:

"Copy UPI ID"

}

</button>

</div>

<div className="nex-support-upi">

    krishsahu8827@ybl

</div>

                        </div>

                    </div>

                )

            }

        </footer>

    );

}
