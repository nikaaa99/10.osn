
$(document).ready(function() {

    // ЗАДАНИЕ 1

    $("#changeBtn").click(function() {

        
        $("#title").text("Мои дела");

        // четные 
        $("#taskList li:nth-child(even)").css("background-color", "gray");

        // нечетные 
        $("#taskList li:nth-child(odd)").css("background-color", "white");

      
        $("#taskList").append("<li>Изучить jQuery</li>");

    });


    // ЗАДАНИЕ 2

    $("#name").blur(function() {

        if ($(this).val() === "") {
            $(this).css("border", "2px solid red");
        } else {
            $(this).css("border", "1px solid #ccc");
        }

    });


    $("#myForm").submit(function(event) {
       
        event.preventDefault();

        let name = $("#name").val();

        if (name !== "") {
            $("#greeting").text("Привет, " + name + "!");
        } else {
            $("#greeting").text("Введите имя!");
        }

    });

});
