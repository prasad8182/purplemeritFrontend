const authHeader = () => ({
  headers: {
    'x-token': localStorage.getItem('token')
  }
})

export default authHeader
