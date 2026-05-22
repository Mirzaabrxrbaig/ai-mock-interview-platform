import Webcam from "react-webcam";

function WebcamSection() {
  return (
    <div className="bg-zinc-900 rounded-2xl p-5 shadow-lg">

      <h2 className="text-2xl font-semibold mb-4">
        Camera Feed
      </h2>

      <div className="overflow-hidden rounded-xl">
        <Webcam
          audio={false}
          mirrored={true}
          className="w-full h-[500px] object-cover"
        />
      </div>

    </div>
  );
}

export default WebcamSection;