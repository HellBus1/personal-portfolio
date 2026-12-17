const TitleSection = () => {
  return (
    <div className='mb-8'>
      <span className='text-xs font-semibold tracking-wider text-primary uppercase mb-2 block'>
        Technical Writing
      </span>
      <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold font-display text-neutral-content tracking-tight mb-3'>
        Articles
      </h1>
      <p className='text-sm sm:text-base text-base-content max-w-2xl leading-relaxed'>
        Curated engineering essays published on Medium covering Spring Boot database transactions,
        JVM garbage collection tuning, and cross-platform mobile architecture.
      </p>
    </div>
  )
}

export default TitleSection
