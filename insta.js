const followBtn = document.getElementById("followBtn");
    const messageBtn = document.getElementById("messageBtn");
    const profileImg = document.getElementById("profileImg");
    const followersCount = document.getElementById("followers");

  
    const imgFollow = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcZkXEs7VFsOn4UldcNQRddnR5LeOXR8d4Tw&s"; 
    const imgUnfollow = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjV2NCsaCEKy6QPRMRyLdQIjXAh7qn8xUwyg&s"; 

    let followers = 425;
    let isFollowing = false;

    followBtn.addEventListener("click", () => {
      if (!isFollowing) {
        followBtn.textContent = "Following";
        followBtn.className = "btn following";
        profileImg.src = imgFollow;
        followersCount.textContent = ++followers;
        isFollowing = true;
      }
    });

    messageBtn.addEventListener("click", () => {
      if (isFollowing) {
        followBtn.textContent = "Follow";
        followBtn.className = "btn follow";
        profileImg.src = imgUnfollow;
        followersCount.textContent = --followers;
        isFollowing = false;
      }
    });