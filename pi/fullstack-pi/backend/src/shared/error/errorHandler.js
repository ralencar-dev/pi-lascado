export function errorHandler(error, req, res, next){
    console.log(error)

    const statusCode = error.statusCode || 500
    const message = error.message || "Internal server Error"
    
    res.status(statusCode).json({
        sucess: false,
        statusCode,
        message
    })
}