export function AboutMission() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Card 1 - Who We Are */}
          <div className="w-full h-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="h-full flex flex-col">
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/images/bacsa-team-event.jpg"
                  alt="BACSA team members at a professional conference with the official BACSA banner"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Content Section */}
              <div className="flex-1 p-8 flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Who We Are
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  At BACSA, we bring together passionate students from
                  biotechnology and computer science to create innovative
                  solutions for real-world challenges. We foster collaborative
                  research projects, organize cutting-edge workshops, and host
                  networking events that bridge the gap between biological
                  sciences and computational technologies.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 - Our Mission */}
          <div className="w-full h-full bg-gradient-to-br from-bacsa-mountain-meadow to-bacsa-botticelli rounded-3xl shadow-xl overflow-hidden">
            <div className="h-full flex flex-col">
              {/* Image Section - Updated with BACSA Conference image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/images/bacsa-conference-2025.jpg"
                  alt="BACSA Conference 2025 presentation screen in a modern auditorium with professional setup"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bacsa-cloud-burst/40 to-transparent"></div>
              </div>

              {/* Content Section */}
              <div className="flex-1 p-8 flex flex-col justify-center text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight drop-shadow-lg">
                  Our Mission
                </h2>
                <p className="text-lg leading-relaxed opacity-95 drop-shadow-sm">
                  Our mission is to empower students of all skill levels and
                  experiences to foster their passion and accelerate their
                  career in biotechnology and computer science. Through hands-on
                  workshops, industry panels, hackathons, and collaborative
                  research opportunities, we provide the best resources and
                  connections for University of Toronto students.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
