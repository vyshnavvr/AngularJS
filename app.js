
let a=angular.module("myApp",["ngRoute"])
    a.controller("moviesController",function($scope,$http)
    {
        $http.get("https://raw.githubusercontent.com/dreadwing148/json/main/mvt_info.json")
        .then(function(response){
         console.log(response)
        $scope.movie=response.data
        })
    })
    a.config(function($routeProvider){
    $routeProvider
    .when("/",{
        templateUrl:"views/home.html"

    })
    .when("/category",{
        templateUrl:"views/category.html",
        controller:"moviesController"
    })
    .when("/contact",{
        templateUrl:"views/contact.html"
  
    })
    .otherwise({redirectTo:"/"})
})