

function total(){
    valor = parseFloat($(".pan option:selected").val());
    valor += parseFloat($(".carne option:selected").val());
    valor+=parseFloat($(".bebidas .check input:radio[name=bebidas]:checked").val());
    $(".ingredientes .check input:checkbox[name=ingredientes]:checked").each(function(){
        valor+=parseFloat($(this).val());
    });
    $(".salsas .check input:checkbox[name=salsas]:checked").each(function(){
        valor+=parseFloat($(this).val());
    });
    $(".patatas .check input:checkbox[name=patatas]:checked").each(function(){
        valor+=parseFloat($(this).val());
    });
    valor=4+valor;
    return valor;

   
}
function pedir(){
   

    if (valor > 0) {
        document.getElementById("txt").innerHTML="El importe de tu pedido es "+ valor.toFixed(2)+" € <br> En 10 minutos lo tienes"
    } else {
        document.getElementById("txt").innerHTML="No tienes nada pedido"
       
    }
    total()=0
    valor=4+valor;
    return valor;
}



$(".pan").change(function() { 
    $("#tot-importe").text(total().toFixed(2));
    pan=$(".pan option:selected").attr("id");
    $("#txtpan").text(pan);
});
$(".carne").change(function() { 
    $("#tot-importe").text(total().toFixed(2));
    carne=$(".carne option:selected").attr("id");
    $("#txtcarne").text(carne);
});


$(".patatas").click(function () {	 
    $("#tot-importe").text(total().toFixed(2));
    
        pat=[]; 

        if($(".patatas .check input:checkbox[name=patatas]:checked").length == 0){
            $("#txtpatatas").html("Sin patatas");
        } else {
            $(".patatas .check input:checkbox[name=patatas]:checked").each(function(){
                pat.push($(this).attr("id")); 
                $("#txtpatatas").html(pat.join('-'));
            });
        }
});

$(".ingredientes").click(function () {	 
    $("#tot-importe").text(total().toFixed(2));
        ing=[]; 
        if($(".ingredientes .check input:checkbox[name=ingredientes]:checked").length == 0){
            $("#txting").html("Sin ingredientes");
        } else {
            $(".ingredientes .check input:checkbox[name=ingredientes]:checked").each(function(){
                ing.push($(this).attr("id")); 
                $("#txting").html(ing.join('-'));
            });
        }  
});
$(".bebidas").click(function(){
    $("#tot-importe").text(total().toFixed(2));
   
});
$(".salsas").click(function(){
    $("#tot-importe").text(total().toFixed(2));
});







jQuery('.formcon').foxholder({
    placeholderDemo: 3, 
    buttonDemo: 5 
  });

  $(function(){
       
    $("#f1").click(function(){
        $(this).fadeTo(1000,1);
        $("#f2,#f3,#f4").fadeTo(1000,0.2);
    })
    $("#f2").click(function(){
        $(this).fadeTo(1000,1);
        $("#f1,#f3,#f4").fadeTo(1000,0.2);
    })
    $("#f3").click(function(){
        $(this).fadeTo(1000,1);
        $("#f1,#f2,#f4").fadeTo(1000,0.2);
    })
    $("#f4").click(function(){
        $(this).fadeTo(1000,1);
        $("#f1,#f2,#f3").fadeTo(1000,0.2);
    })
  })