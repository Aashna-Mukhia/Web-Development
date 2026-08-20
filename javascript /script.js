// Task 1: Dynamic Color Changer

let colorBox = document.getElementById("colorBox");
let colorInput = document.getElementById("colorInput");
let resetButton = document.getElementById("resetButton");

// Change color
colorInput.addEventListener("input", function() {
    colorBox.style.backgroundColor = colorInput.value;
});

// Reset color
resetButton.addEventListener("click", function() {
    colorBox.style.backgroundColor = "lightblue";
});


// Task 2: Understanding Callbacks

function getUser(id, callback) {

    setTimeout(function() {

        callback({
            id: id,
            name: "Ram"
        });

    }, 2000);
}

getUser(1, function(user) {
    console.log("User:", user.name);
});


// Task 3: Callback Hell

function getUserData(id, callback) {

    setTimeout(function() {

        console.log("User fetched");

        callback({
            id: id,
            name: "Ram"
        });

    }, 1000);
}


function getPosts(userId, callback) {

    setTimeout(function() {

        console.log("Posts fetched");

        callback(["post1", "post2"]);

    }, 1000);
}


function getComments(post, callback) {

    setTimeout(function() {

        console.log("Comments fetched");

        callback(["nice", "good"]);

    }, 1000);
}


// Nested callbacks
getUserData(1, function(user) {

    getPosts(user.id, function(posts) {

        getComments(posts[0], function(comments) {

            console.log("User:", user);
            console.log("Posts:", posts);
            console.log("Comments:", comments);

        });

    });

});


// Task 4: Promises

function getUserPromise() {

    return new Promise(function(resolve, reject) {

        setTimeout(function() {

            resolve({
                id: 1,
                name: "Ram"
            });

        }, 1000);

    });
}


function getPostsPromise() {

    return new Promise(function(resolve, reject) {

        setTimeout(function() {

            resolve(["post1", "post2"]);

        }, 1000);

    });
}


function getCommentsPromise() {

    return new Promise(function(resolve, reject) {

        setTimeout(function() {

            resolve(["nice", "good"]);

        }, 1000);

    });
}


getUserPromise()

    .then(function(user) {

        console.log("User:", user);

        return getPostsPromise();

    })

    .then(function(posts) {

        console.log("Posts:", posts);

        return getCommentsPromise();

    })

    .then(function(comments) {

        console.log("Comments:", comments);

    })

    .catch(function(error) {

        console.log("Error:", error);

    });


// Task 5: Async / Await

async function showData() {

    try {

        let user = await getUserPromise();

        console.log("User:", user);

        let posts = await getPostsPromise();

        console.log("Posts:", posts);

        let comments = await getCommentsPromise();

        console.log("Comments:", comments);

    } catch (error) {

        console.log("Error:", error);

    }
}

showData();