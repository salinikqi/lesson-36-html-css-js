// $(window).ready(function(){
//     alert("It is working!!!")
// });

$('#header');
$('li');
$('ul li');
$('student');
$('a.test:first');
$('tr:odd');
$('div:visible');

$('li').click(function(){
    alert("clicked");
});

$('#btn').click(function(){
    $('#h1').text('Testing text');
    $('#h1').append(' extra');
});


$('#myDiv').click(function(){
    $(this).addClass('clicked');
})
.find('span')
.attr('title', 'Hover over me')

$('#btn3').click(function(){
    $('.hidden').show('slow');
});                   

$('#btn4').click(function(){
    $('.hidden').hide('slow');
});  

$('.square').click(function(){
    $('.square').animate({
        'width': '200px',
        'height': '200px',
    });
});

$('.testing').click(function(){
    $('.testing').animate({
        'left': '+=50px',
        'opacity': '0.25'
    },
    300,
    function(){
        console.log("Animation complete");
    }

    );

});
