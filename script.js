$(document).ready(function() {
    let correctColor;
    function generateRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }
    function startGame() {
        correctColor = generateRandomColor();
        $('#colorBox').css('background-color', correctColor);
        $('#rgbValue').text(`RGB Code: (???, ???, ???)`).css({'padding': ''});
        $('.option-btn').css({'border': '', 'color': ''});
        $('#result').text('');
        $('.option-btn').prop('disabled', false);
        if ($('#easyMode').hasClass('active')) {
            $('#colorBox').css({'display': '', 'visibility': ''});
            const options = [correctColor, generateRandomColor(), generateRandomColor()];
            options.sort(() => 0.5 - Math.random());
            $('.easy-options #option1').text(options[0]).data('color', options[0]);
            $('.easy-options #option2').text(options[1]).data('color', options[1]);
            $('.easy-options #option3').text(options[2]).data('color', options[2]);
            $('.easy-options').addClass('active');
            $('.hard-options').removeClass('active');
            $('.reverse-options').removeClass('active');
        } else if ($('#hardMode').hasClass('active')){
            $('#colorBox').css({'display': '', 'visibility': ''});
            $('.hard-options').addClass('active');
            $('.easy-options').removeClass('active');
            $('.reverse-options').removeClass('active');
        } else {
            $('#rgbValue').text(`RGB Code: ${correctColor}`).css({'padding-top': '35px', 'padding-bottom': '20px'});
            $('#colorBox').css({'display': 'none', 'visibility': 'hidden'});
            const options = [correctColor, generateRandomColor(), generateRandomColor()];
            options.sort(() => 0.5 - Math.random());
            $('.reverse-options #option1').css('background-color', options[0]).data('color', options[0]);
            $('.reverse-options #option2').css('background-color', options[1]).data('color', options[1]);
            $('.reverse-options #option3').css('background-color', options[2]).data('color', options[2]);
            $('.reverse-options').addClass('active');
            $('.easy-options').removeClass('active');
            $('.hard-options').removeClass('active');
        }
    }
    $('.easy-options .option-btn').click(function() {
        const selectedColor = $(this).data('color');
        if (selectedColor === correctColor) {
            $('#result').text('Congratulations!');
            $('#rgbValue').text(`RGB Code: ${correctColor}`);
            $(this).css({'border': 'solid 1px green', 'color': 'green'});
            $('.option-btn').prop('disabled', true);
        } else {
            $('#result').text('Wrong choice.Try again.');
            $(this).css({'border': 'solid 1px red', 'color': 'red'});
        }
    });
    $('#guessBtn').click(function() {
        const r = $('#rInput').val();
        const g = $('#gInput').val();
        const b = $('#bInput').val();
        const guessedColor = `rgb(${r}, ${g}, ${b})`;
        const corrR = parseInt(correctColor.substr(4));
        const subString = correctColor.substr(correctColor.indexOf(',')+2);
        const corrG = parseInt(correctColor.substr(correctColor.indexOf(',')+2));
        const corrB = parseInt(subString.substr(subString.indexOf(',')+2));
        if (guessedColor === correctColor) {
            $('#result').text('Congratulations!');
            $('#rgbValue').text(`RGB Code: ${correctColor}`);
            $('#rRight').css({'display': 'inline'});
            $('#gRight').css({'display': 'inline'});
            $('#bRight').css({'display': 'inline'});
        } else {
            $('#result').text(`Wrong choice. Try again`);
            if(corrR > r) {
                $('#rArrUp').css({'display': 'inline'});
                $('#rArrDown').css({'display': 'none'});
                $('#rRight').css({'display': 'none'});
            } else if(corrR < r) {
                $('#rArrUp').css({'display': 'none'});
                $('#rArrDown').css({'display': 'inline'});
                $('#rRight').css({'display': 'none'});
            } else if(corrR == r) {
                $('#rArrUp').css({'display': 'none'});
                $('#rArrDown').css({'display': 'none'});
                $('#rRight').css({'display': 'inline'});
            }
            if(corrG > g) {
                $('#gArrUp').css({'display': 'inline'});
                $('#gArrDown').css({'display': 'none'});
                $('#gRight').css({'display': 'none'});
            } else if(corrG < g) {
                $('#gArrUp').css({'display': 'none'});
                $('#gArrDown').css({'display': 'inline'});
                $('#gRight').css({'display': 'none'});
            } else if(corrG == g) {
                $('#gArrUp').css({'display': 'none'});
                $('#gArrDown').css({'display': 'none'});
                $('#gRight').css({'display': 'inline'});
            }
            if(corrB > b) {
                $('#bArrUp').css({'display': 'inline'});
                $('#bArrDown').css({'display': 'none'});
                $('#bRight').css({'display': 'none'});
            } else if(corrB < b) {
                $('#bArrUp').css({'display': 'none'});
                $('#bArrDown').css({'display': 'inline'});
                $('#bRight').css({'display': 'none'});
            } else if(corrB == b) {
                $('#bArrUp').css({'display': 'none'});
                $('#bArrDown').css({'display': 'none'});
                $('#bRight').css({'display': 'inline'});
            }
            
        }
    });
    $('.reverse-options .option-btn').click(function() {
        const selectedColor = $(this).data('color');
        if (selectedColor === correctColor) {
            $('#result').text('Congratulations!');
            $(this).css({'border': 'solid 3px green', 'color': 'green'});
            $('.option-btn').prop('disabled', true);
        } else {
            $('#result').text('Wrong choice.Try again.');
            $(this).css({'border': 'solid 3px red', 'color': 'red'});
        }
    });
    $('#easyMode').click(function() {
        $(this).addClass('active');
        $('#hardMode').removeClass('active');
        $('#reverseMode').removeClass('active');
        startGame();
    });
    $('#hardMode').click(function() {
        $(this).addClass('active');
        $('#easyMode').removeClass('active');
        $('#reverseMode').removeClass('active');
        startGame();
    });
    $('#reverseMode').click(function() {
        $(this).addClass('active');
        $('#easyMode').removeClass('active');
        $('#hardMode').removeClass('active');
        startGame();
    });
    $('#newGame').click(startGame);
    startGame();
});
