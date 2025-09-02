import React from 'react'

export const LinkCard = ({ link }) => {

    return (
        <>

            <h2>Посилання</h2>
            <p>Скорочене посилання: <a href={link.to} target="_blank" rel='noopener noreferrer'>{link.to}</a></p>
            <p>Оригінальне помилання: <a href={link.from} target="_blank" rel='noopener noreferrer'>{link.from}</a></p>
            <p>Кількість переходів по посиланню: <strong>{link.clicks}</strong></p>
            <p>Дата сторення: <strong>{new Date(link.date).toLocaleDateString()}</strong></p>
        </>
    )

}