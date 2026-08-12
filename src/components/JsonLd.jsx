import { useEffect } from 'react'

export default function JsonLd({ data, id = 'page-jsonld' }) {
  const serialized = JSON.stringify(data)

  useEffect(() => {
    let script = document.getElementById(id)
    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = id
      document.head.appendChild(script)
    }

    script.textContent = serialized

    return () => {
      script.remove()
    }
  }, [serialized, id])

  return null
}
