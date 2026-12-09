import React from 'react'

export default function Footer() {
    return <footer className='dark'>
        <div className='footer__contact_wrapper'>
            <div className='contact'>
                <h2 className='footer__title'>Kontakt</h2>
                <address>
                    <p>Torvesøvej 22, 1.</p>
                    <p>1131 København K</p>
                </address>
                <p>CVR: 22446187</p>
                <p>Husk at du kan få fradrag for donationer på op til 16.600 kr.</p>
            </div>
            <p className='copyright'> &copy; 2024 - Foreningen for Dyrevelfærd</p>
        </div>
        <div>
            <h3 className='footer__title'>Partnere</h3>
            <ul>
                <li>Anima</li>
                <li>World Animal Protection</li>
                <li>Fødevarestyrelsen</li>
                <li>Faktalink</li>
            </ul>
        </div>
    </footer>
}
