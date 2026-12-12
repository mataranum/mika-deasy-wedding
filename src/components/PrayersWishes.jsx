import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function PrayersWishes() {
  const [wishes, setWishes] = useState([])
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function fetchWishes() {
    const { data, error } = await supabase
      .from('wedding_wishes')
      .select('*')
      .order('id', { ascending: false })

    if (!error) setWishes(data || [])
  }

  useEffect(() => {
    fetchWishes()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()

    if (!name.trim() || !message.trim()) {
      alert('Nama dan pesan wajib diisi.')
      return
    }

    setLoading(true)

    const { error } = await supabase
      .from('wedding_wishes')
      .insert([{
        name: name.trim(),
        address: address.trim(),
        message: message.trim()
      }])

    setLoading(false)

    if (error) {
  console.error('Supabase error:', error)
  alert('Gagal mengirim: ' + error.message)
  return
}

    setName('')
    setAddress('')
    setMessage('')
    await fetchWishes()
    alert('Terima kasih! Doa dan ucapan Anda berhasil dikirim.')
  }

  return (
    <section className="invitation__wishes" id="wishes">
      <p>DOA DAN UCAPAN</p>
      <h2>Doa & Ucapan</h2>
      <p>Tinggalkan doa dan ucapan terbaik untuk kami.</p>

      <div className="wishes__list">
        {wishes.map((wish) => (
          <div className="wishes__card" key={wish.id}>
            <strong>{wish.name}</strong>
            {wish.address && <p>{wish.address}</p>}
            <p>{wish.message}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="wishes__form">
        <h3>Kirim Ucapan</h3>

        <input
          type="text"
          placeholder="Nama lengkap"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Alamat"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <textarea
          placeholder="Tuliskan doa dan ucapan Anda..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Mengirim...' : 'Kirim Ucapan'}
        </button>
      </form>
    </section>
  )
}