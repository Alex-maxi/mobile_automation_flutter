class Helpers {

    static base64ToObject(base64String) {
        console.log(">>> Base64 String: ", base64String)
        const decodedString = Buffer.from(base64String, 'base64').toString('utf8');
        const parsedObject = JSON.parse(decodedString);
        return parsedObject;
    }

}

module.exports = Helpers;
