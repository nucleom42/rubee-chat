Rubee::Router.draw do |router|
  router.get('/', to: 'welcome#show') # override it for your app
  router.get('/ws', to: 'users#websocket') # entry point to start websocket session

  router.post('/users', to: 'users#create')
end
