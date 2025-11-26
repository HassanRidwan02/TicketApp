
import { useState } from "react";
import { useNavigate } from 'react-router-dom'
import uploadSVG from "./assets/images/icon-upload.svg";

export default function DetailsForm() {
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const navigate = useNavigate();

  function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setAvatarPreview(null);
    setAvatarFile(null);
  }

  function handleDetails(formData) {
    // append the avatar file manually
    if (avatarFile) {
      formData.append("avatar", avatarFile);
    }

    const name = formData.get("name");
    const email = formData.get("email");
    const github = formData.get("github");
    const avatar = formData.get("avatar");

    console.log({ name, email, github, avatar });

    // NOW generate the ticket OR navigate
  }

 function onSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);

  const name = formData.get("name");
  const email = formData.get("email");
  const github = formData.get("github");

  handleDetails(formData);

  navigate('/ticket', {
    state: {
      name,
      email,
      github,
      avatarPreview
    }
  });
}


  return (
    <div className="form-container">

      <form onSubmit={onSubmit}>

        {/* Upload Avatar */}
        <label>
          Upload Avatar
        </label>

        <div>
        <div className='upload-container'>
          {/* Avatar preview OR upload icon */}
          {avatarPreview ? (
            <img
              src={avatarPreview}
              alt="avatar"
            />
          ) : (
            <div>
              <img src={uploadSVG} alt="upload icon" />
            </div>
          )}

          {/* Buttons */}
          <div>

            {avatarPreview && (
              <button
                type="button"
                onClick={removeImage}
              >
                Remove image
              </button>
            )}

            <label>
              Change image
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                hidden
              />
            </label>

            {!avatarPreview && (
              <label>
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  hidden
                />
              </label>
            )}
          </div>
          </div>

          {/* Instructions */}
          <p>
            Upload your photo (JPG or PNG, max size: 5MB).
          </p>
        </div>

        {/* NAME */}
        <label>
          Full Name
          <input
            type="text"
            name="name"
          />
        </label>

        {/* EMAIL */}
        <label>
          Email Address
          <input
            type="email"
            name="email"
          />
        </label>

        {/* GITHUB */}
        <label>
          GitHub Username
          <input
            type="text"
            name="github"
          />
        </label>

        {/* SUBMIT */}
        <button type="submit">
          Generate My Ticket
        </button>
      </form>

    </div>
  );
}
