$(document).ready(function(){
    // WA Button
    $(function () {
        $('#WAButton').floatingWhatsApp({ 
            phone: '+584122244298', //WhatsApp Business phone number 
            headerTitle: 'Escribenos a Whatsapp!', //Popup Title 
            popupMessage: 'Hola, ¿En qué podemos ayudarte?', //Popup Message 
            showPopup: true, //Enables popup display 
            buttonImage: '<img src="img/iconos/whatsapp_2.svg" />', //Button Image
            size: '60px', 
            zIndex: 890,
            //headerColor: 'crimson', //Custom header color 
            //backgroundColor: 'crimson', //Custom background button color 
            position: "right" //Position: left | right 
        }); 
    }); 
    $(document).on('click', '.AddToCartIndex', function()
    {
        //ModalWait();
        var ProductCode= $(this).attr('value'); 
        var Quantity = 1;
    
        // variable para el menaje a decir en los modales 
        var msjCarritoI = "";
    
        $.ajax({
            url: 'includes/QueryPHP/Details/ProductoAlCarrito.php',
            global: false,
            type: 'POST',
            data: { ProductCode: ProductCode , Quantity : Quantity},
            beforeSend: function (xhr) {
                xhr.overrideMimeType('text/plain; charset=x-user-defined');
            },
            success: function (data) {
    
                //// // ;
    
                // vaidacion de si el usuario no esta en sesion
                if (data.trim() == "0") {
                    
                    window.location = 'Ini.php?l';
                    return;
                }
    
                if (data.trim() == "10") {
                    
                    //alert("Codigo de producto no disponible");
                    msjCarritoI = "Codigo de producto no disponible";
                    $('#txtProductsModal').html(msjCarritoI);
                    $('#productsModalCenter').modal('show');
                    return;
                }
    
                if (data.trim() == "11") {
                    
                    //alert("Cantidad de producto no disonible");
                    msjCarritoI = "Cantidad de producto no disonible";
                    $('#txtProductsModal').html(msjCarritoI);
                    $('#productsModalCenter').modal('show');
                    return;
                }
    
    
                // si todo va bien entonces caera en esta seccion de aca
                if(data.trim() == "1"){
    
                    var valorInput = $("#carrito").text();
                    var valorOuput = parseInt(valorInput);
                    valorOuput=valorOuput+parseInt(Quantity);
                    $("#carrito").text(valorOuput);
                    var valorInput = $("#carritoMobile").text();
                    var valorOuput = parseInt(valorInput);
                    valorOuput=valorOuput+parseInt(Quantity);
                    $("#carritoMobile").text(valorOuput);
                    CargarCarrito();
                    
                    //alert("El producto fue enviado a la cesta.");
                    // msjCarritoI = "El producto fue enviado a la cesta.";
                    // $('#txtProductsModal').html(msjCarritoI);
                    // $('#productsModalCenter').modal('show');
    
                }else if(data.trim() == "2"){
                
                    //alert("El producto ya ha sido asignado a la cesta anteriormente.");
                    msjCarritoI = "El producto ya ha sido asignado a la cesta anteriormente.";
                    $('#txtProductsModal').html(msjCarritoI);
                    $('#productsModalCenter').modal('show');
    
                }else if(data.trim() == "3"){
    
                    //alert("El producto no posee existencia en este momento.");
                    msjCarritoI = "El producto no posee existencia en este momento.";
                    $('#txtProductsModal').html(msjCarritoI);
                    $('#productsModalCenter').modal('show');
    
                }else if(data.trim() == "4"){
    
                    //alert("El producto fue enviado a la cesta con la existencia disponible en este momento.",{location:"Product.php?code="+ProductCode});
                    msjCarritoI = "El producto fue enviado a la cesta con la existencia disponible en este momento.";
                    $('#txtProductsModal').html(msjCarritoI);
                    $('#productsModalCenter').modal('show');
    
                }else{
    
                    //alert("Ha ocurrido un error al cargar el producto. Descripción: " + data,{title:"Error"});
                    msjCarritoI = "Ha ocurrido un error al cargar el producto. Descripción: " + data;
                    $('#txtProductsModal').html(msjCarritoI);
                    $('#productsModalCenter').modal('show');
                }
            }
        });
                
    });

    $document = $(document);

    $spinner_element = `
        <div class="spinner-border" role="status">
            <span class="sr-only">Loading...</span>
        </div>`;

    $document.on('click', '.check_stock', function() {
        $this = $(this);
        let branchCode = $this.data('branch');
        let productCode = $this.data('product');
        
        $('#check_stock_modal').modal('show');

        $('.stock_modal_change_branch').addClass('d-none');

        $stock_modal_body = $('#check_stock_modal').find('.modal-body');
        $stock_modal_body.empty();

        $stock_modal_body.append($spinner_element);

        $.ajax({
            url: 'includes/QueryPHP/Sucursal/GetBranchesByCity.php',
            type: 'get',
            dataType: 'json',
            success: function({ type, cities }) {
                switch (type) {
                    case '0':
                        const element = '<div class="mb-3">Lo sentimos, no hay tiendas disponibles.</div>';

                        $stock_modal_body.append(element);
                        break;
                    case '1':
                        $('.spinner-border').remove();

                        let optionList = '';
                
                        cities.forEach(({ ciudad }) => {
                            optionList += `<option value="${ciudad}">
                                                ${ciudad}
                                            </option>`;
                        });

                        const selectElement = `
                            <div class="mb-3">Por favor, seleccione una ciudad</div>
                            <select 
                                id="stock_list_select_city"
                                data-actualbranch="${branchCode}" 
                                data-product="${productCode}"
                            >
                                ${optionList}
                            </select>
                            <div class="mt-2 d-none stock_modal_red_msg">
                                Lo sentimos, la ciudad de <span class="city_name"></span> no posee tiendas con stock
                            </div>`;

                        $stock_modal_continue = $('.stock_modal_continue');
                        $stock_modal_continue.removeClass('d-none');
                        $stock_modal_body.append(selectElement);
                        break;
                }
            }
        });
    });

    $document.on('click', '.stock_modal_continue', function() {
        $stock_list_select_city = $('#stock_list_select_city');
        $stock_modal_red_msg = $('.stock_modal_red_msg');
        $stock_modal_body = $('#check_stock_modal').find('.modal-body');

        let citySelected = $stock_list_select_city.val();
        let actualBranch = $stock_list_select_city.data('actualbranch');
        let product = $stock_list_select_city.data('product');

        $.ajax({
            url: 'includes/QueryPHP/Sucursal/GetBranchesStorage.php',
            type: 'get',
            data: { actualBranch, product, citySelected },
            dataType: 'json',
            success: function({ type, branches, currentBranch }) {
                switch (type) {
                     case '0':
                        $stock_modal_red_msg.removeClass('d-none');
                        $('.city_name').text(citySelected);
                        break;
                    case '1':
                        // if (!$stock_modal_red_msg.hasClass('d-none')) {
                        //     $stock_modal_red_msg.addClass('d-none');
                        // }

                        $stock_modal_body.empty();

                        let optionList = '';
                        let selectedBranch = '';

                        branches.forEach(({ sucursal, codigo_sucursal }) => {
                            if (currentBranch === codigo_sucursal) {
                                selectedBranch += 'selected';
                            }

                            optionList += `<option value="${codigo_sucursal}" ${selectedBranch}>
                                                ${sucursal}
                                            </option>`;
                        });

                        const selectElement = `
                            <div class="mb-3">Las siguientes tiendas poseen stock</div>
                            <select 
                                id="stock_list_select_branch"
                            >
                                ${optionList}
                            </select>`;

                        $stock_modal_continue = $('.stock_modal_continue');
                        $stock_modal_change_branch = $('.stock_modal_change_branch');

                        $stock_modal_continue.addClass('d-none');
                        $stock_modal_change_branch.removeClass('d-none');
                        $stock_modal_body.append(selectElement);
                        break;
                }
            }
        });
    });

    $document.on('click', '.stock_modal_change_branch', function() {
        $sucursal = $('#stock_list_select_branch').val();
        window.location = `Sucursal.php?code=${$sucursal}`;
    });

    Test();
    $("#sucursales").hide();
    //CargarCarrito();
    //CargarSucursales();
    //CargarEventos();
    $("header .Menu .MenuContainer .Categories").click(function(){
        window.location = "Products.php";
    });


    $("headermini input").keypress(function(e) {
        if(e.which == 13) {
            var href = "";
            $('.Head .HeadContainer .Search .Input img').click();
        }
    });

    $("header input").keypress(function(e) {
        if(e.which == 13) {
            var href = "";
            $('.Head .HeadContainer .Search .Input img').click();
        }
    });
    $("#Buscador").keypress(function(e) {
        if(e.which == 13) {
            var href = "";
            BuscarProd();
        }
    });

    $(".Mobile .Bottom .Search .Input .btnSearch").click(function(){
        var href = "";
        var texto = $(".Mobile .Bottom .Search .Input input").val();
        if(texto.trim() != ""){
            if(getParameterByName("cat") != ""){
                var soloen = $("#cCategoria").is(":checked");
                if(soloen){
                    href = href + "?cat="+getParameterByName("cat")+"&desSolo="+texto;
                }else{
                    href = href + "?des="+texto;
                }

            }else{
                href = href + "?des="+texto;
            }
            window.location = "Products.php"+href;
        }
    });

    $(".Head .HeadContainer .Search .Input img").click(function(){

        var href = "";
        var texto = $("#Buscador").val();
        if(texto.trim() != ""){
            if(getParameterByName("cat") != ""){
                var soloen = $("#cCategoria").is(":checked");
                if(soloen){
                    href = href + "?cat="+getParameterByName("cat")+"&desSolo="+texto;
                }else{
                    href = href + "?des="+texto;
                }

            }else{
                href = href + "?des="+texto;
            }
            window.location = "Products.php"+href;
        }
    });
    var controladorTiempo="";

    $("#Buscador").keyup(function(e) {
       
                clearTimeout(controladorTiempo);
                var key = $(this).val();	
                controladorTiempo = setTimeout(SugeridosProd(key), 20);
              	

    });

    $("header .Menu .MenuContainer .Categories").hover(function(){

        $(".Overlay").addClass("Block");

    }, function(){
            $(".Overlay").removeClass("Block");
        }
    );
    $("header .Menu .MenuContainer .Profile").hover(function(){

        $(".Overlay").addClass("Block");

    }, function(){
            $(".Overlay").removeClass("Block");
        }
    );

    $(".Mobile .Top .Menu").click(function(){
        OpenMobileMenu();
    });
    $(".MobileMenu .Menu .Header .Close, .MobileMenu .Overlay").click(function(){
        CloseMobileMenu();
    });
    function OpenMobileMenu(){
        $( ".MobileMenu" ).show( "slow", function() {
            // Animation complete.
        });
        $('body').css('overflow-y', 'hidden');

    }
    function CloseMobileMenu(){
        $(".MobileMenu").hide();
        $('body').css('overflow-y', 'auto');
    }

 
    $(".UpDownInput .Input input").on("blur",function(e){
        
        var Editable=$(this).attr("Edit");
        var Maximo=$(this).attr("max");
        var pid=$(this).attr("pid");
        var Valor=$(this).val();
        
        if ((Editable) == 1) 
        {
            //si el valor es mayor entoces coloco el mayor valor permitido
            //Ademas de rendondear a 2 
            if (parseFloat(Valor)>parseFloat(Maximo))
            {
                alert("El valor maximo es de: " + Maximo );
                //$(this).val(parseFloat(Maximo).toFixed(2));
                $( "input[pid*='"+ pid +"']").val(parseFloat(Maximo).toFixed(2));
            }
            else
            {
                //$(this).val(parseFloat(Valor).toFixed(2));

                $( "input[pid*='"+ pid +"']").val(parseFloat(Valor).toFixed(2));
            } 
            
        }
        else
        {
            e.preventDefault();
        }
        
        
    });

    $(".UpDownInput .Input input").keypress(function(e){

        var Editable=$(this).attr("Edit");

        if ((Editable) == 1) {

        }
        else
        {
            e.preventDefault();
        }
        
    });
    $(".QuantityInput .Input input").on("change",function(e){
            
        var ObjectMe = $(".UpDownButton");
        var ObjectUpDownInput = ObjectMe.closest(".UpDownInput");
        //var ObjectInput = ObjectUpDownInput.find(".Input input");
        var ObjectInput = $(this);
        //var InputVal = $(".QuantityInput .Input input").val();
        var InputVal = $(this).val();
        var Min = Number(ObjectInput.attr("min"));
        var Max = Number(ObjectInput.attr("max"));
        var pid=$(this).attr("pid");
        var RowId=$(this).attr("rid");
        $( "input[pid*='"+ pid +"']").val(parseFloat(InputVal).toFixed(2));

       
        //esto se valida ya por que en la cesta no se usa esta
        if (RowId == undefined)
        {   
           RowId="";
        }

        //ObjectInput.val(InputVal);
        if( (ObjectUpDownInput.attr("price")) && (ObjectUpDownInput.attr("amount")) ){
            var PriceElementArray = ObjectUpDownInput.attr("price").split("-");
            var PriceElementObject = GetElementObject(PriceElementArray[1]);
            var AmountElementArray = ObjectUpDownInput.attr("amount").split("-");
            var AmountElementObject = GetElementObject(AmountElementArray[1]);

            if (RowId=="")
            {
            var Price = TransformFormatType(PriceElementObject.html());
            }
            else
            {
            //var Price = TransformFormatType(PriceElementObject.html());
            var Price = TransformFormatType($(".productprice"+ RowId).html());
            }
            
            var Total = FormatNumber((Price * InputVal).toFixed(2));
            //var Total = $(".amount"+ RowId).html();


            if(PriceElementArray[0] == "refresh"){
                Price = FormatNumber(Price.toFixed(2));
                //PriceElementObject.html(Price);
                
               // $(".amount" + rowid).html(Price);
               $(".productprice"+ RowId).html(Price);
            }
            if(ObjectUpDownInput.attr("quantity")){
                var QuantityElementArray = ObjectUpDownInput.attr("quantity").split("-");
                var QuantityElementObject = GetElementObject(QuantityElementArray[1]);
                if(QuantityElementArray[0] == "refresh"){
                    QuantityElementObject.html(InputVal);
                    
                }
            }
            if(AmountElementArray[0] == "refresh"){

                //AmountElementObject.html(Total);
                $(".amount"+ RowId).html(Total);
            } 
        }
        ObjectInput.blur();

        $('#Subtotal').text(putCommas($('#Subtotal').text()));
        $('#Tax').text(putCommas($('#Tax').text()));
        $('.Total').text(putCommas($('.Total')[0].innerText));
            

        $(".cart_table tbody tr").each(function(rowIndex) {
            
            $value = $(this).find("td:nth-child(6)").text();
            $(this).find("td:nth-child(6) span").text(putCommas($value));
        });

        $(".cart_products_table_mobile tbody tr").each(function(rowIndex) {
            
            $value = $(this).find("td:nth-child(2)").text().trim();
            $(this).find("td:nth-child(2) span").text(putCommas($value));
        });

    });
    var addToCartJS = (productCode, productQuantity, cartType, listCode) => {
            var formData = new FormData();
            formData.append('productCode', productCode);
            formData.append('productQuantity', productQuantity);
            formData.append('cartType', cartType);
            if(listCode != ''){
                formData.append('ListCode', listCode);
            }
            fetch('./includes/Functions/addToCart.php',{
                method: 'POST',
                body: formData,
                cache: 'no-cache'
            }).then(function(response){
                return response.json();
            }).then(function(responseJson){
                $('.toast').css({"display":"block"});
                $('.toast').toast('show');
                $('.toast-body').html('Producto Agregado');
                $('.toast').on('hidden.bs.toast', function(){
                    $('.toast').css({"display":"none"});
                });
                updateCartQuantity();
            })
    }
    var deleteFromCartJS = (productCode, productQuantity, cartType, ListCode = '') => {
        var formData = new FormData();
            formData.append('code', productCode);
            formData.append('quantity', productQuantity);
            formData.append('cartType', cartType);
            if(ListCode != ''){
                formData.append('ListCode', ListCode);
            }
            fetch('./includes/QueryPHP/Cart/DropProductFromCart.php',{
                method: 'POST',
                body: formData,
                cache: 'no-cache'
            }).then(function(response){
                return response.json();
            }).then(function(responseJson){
                $('.toast').css({"display":"block"});
                $('.toast').toast('show');
                $('.toast-body').html('Producto Agregado');
                $('.toast').on('hidden.bs.toast', function(){
                    $('.toast').css({"display":"none"});
                });
                updateCartQuantity();
            })
    }
    $(".UpDownButton").click(function(){
        var url = new URL(window.location); //Check if wishlist
        var urlParam = new URLSearchParams(url.search);
        var listCode = '';
        if(urlParam.get('list') != null){
            listCode = urlParam.get('list');
        }
        var ObjectMe = $(this);
        var ObjectUpDownInput = ObjectMe.closest(".UpDownInput");
        var ObjectInput = ObjectUpDownInput.find(".Input input");
        var InputVal = Number(ObjectInput.val());
        if(InputVal == 0) InputVal = 0;
        var cartType = ObjectInput.attr('cart');
        var code = ObjectInput.attr('code');
        var Min = Number(ObjectInput.attr("min"));
        var Max = Number(ObjectInput.attr("max"));
        var step = Number(ObjectInput.attr('step')); // Cantidad con la cual subira el valor o bajara
        var Editable = ObjectUpDownInput.find(".Input input").attr("Edit"); 
        var ItemsNumber = document.querySelector('#ItemsNumber') != null  ? document.querySelector('#ItemsNumber') : '';
        if(ObjectMe.hasClass("Up")){
            if(InputVal < Max){
                InputVal += step;
                if(ItemsNumber != ''){ ItemsNumber.innerHTML = (Number(ItemsNumber.innerHTML) + step) }else{ console.log('No suma') }
                addToCartJS(code, step, cartType, listCode);
            }
        }else{
            if(ObjectMe.hasClass("Down")){
                if(InputVal > Min){
                    InputVal -= step;
                    if(ItemsNumber != ''){ ItemsNumber.innerHTML = (Number(ItemsNumber.innerHTML) - step) } else { console.log('No Resta') }
                    deleteFromCartJS(code, step, cartType, listCode);
                    if(InputVal < Min)
                    {
                        InputVal=Min
                    }
                }
            }
        }
        if (Editable=="1")
        {
            InputVal=InputVal.toFixed(2);
        }
        ObjectInput.val(InputVal);
        
        if( (ObjectUpDownInput.attr("price")) && (ObjectUpDownInput.attr("amount")) ){
            var PriceElementArray = ObjectUpDownInput.attr("price").split("-");
            var PriceElementObject = GetElementObject(PriceElementArray[1]);
            var AmountElementArray = ObjectUpDownInput.attr("amount").split("-");
            var AmountElementObject = GetElementObject(AmountElementArray[1]);
            var Price = TransformFormatType(PriceElementObject.html()).trim();
            var Total = FormatNumber((Price * InputVal).toFixed(2));
            if(PriceElementArray[0] == "refresh"){
                Price = FormatNumber(Price.toFixed(2));
                PriceElementObject.html(Price);
            }
            if(ObjectUpDownInput.attr("quantity")){
                var QuantityElementArray = ObjectUpDownInput.attr("quantity").split("-");
                var QuantityElementObject = GetElementObject(QuantityElementArray[1]);
                if(QuantityElementArray[0] == "refresh"){
                    QuantityElementObject.html(InputVal);
                }
            }
            if(AmountElementArray[0] == "refresh"){
                
                AmountElementObject.html(Total);
            } 
        }
        ObjectInput.blur();

        // $quantity = $(this).closest('.QuantityInput').find('input.requerir.ShowDecimals').val();
        // $(this).closest('.QuantityInput').find('input.requerir.ShowDecimals').val(parseFloat($quantity,10).toFixed(2));

        // $(this).closest('.QuantityInput').find('input.requerir.ShowDecimals').val($quantityFormatted);

        $('#Subtotal').text(putCommas($('#Subtotal').text()));
        $('#Tax').text(putCommas($('#Tax').text()));
        // 
        
        $total = $('.Total');
        if ($total[0] !== undefined) {
            $total.text(putCommas($total[0].innerText));
        }
            

        $(".cart_table tbody tr").each(function(rowIndex) {
            
            $value = $(this).find("td:nth-child(6)").text().trim();
            $(this).find("td:nth-child(6) span").text(putCommas($value));
        });

        $(".cart_products_table_mobile tbody tr").each(function(rowIndex) {
            
            $value = $(this).find("td:nth-child(2)").text().trim();
            $(this).find("td:nth-child(2) span").text(putCommas($value));
        });


    });

    

    $(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail").click(function(){
        var ObjectMe = $(this);
        var ObjectThumb = ObjectMe.find("img");
        var ObjectImgContainer = ObjectMe.closest(".Thumbnails").parent().find(".Gallery img");
        var SRCThumb = ObjectThumb.attr("src");
        ObjectImgContainer.attr("src",SRCThumb);
        $(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail").removeClass("Selected");
        ObjectMe.addClass("Selected");
        $(".zoomWindowContainer").find("> div").css("background-image","url('"+SRCThumb+"')");
    });
    $(".Middle.Product .ProductDescription .Left .Image .Arrow").click(function(){
        var Action = $(this).attr("action");
        var IndexSelected = Number($(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail.Selected").index()) + 1;
        var CantThumbnails = $(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail").length;
        switch(Action){
            case "next":
                if(IndexSelected == CantThumbnails){
                    $(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail:nth-child(1)").click();
                }else{
                    $(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail:nth-child("+(IndexSelected + 1)+")").click()
                }
            break;
            case "back":
                if(IndexSelected == 1){
                    $(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail:nth-child("+(CantThumbnails)+")").click();
                }else{
                    $(".Middle.Product .ProductDescription .Left .Thumbnails .Thumbnail:nth-child("+(IndexSelected - 1)+")").click()
                }
            break;
        }
    });

    $(".Middle.Product .ProductDescription .Left .Image").mouseenter(function(){
        var mediaquery = window.matchMedia('(max-width: 560px)');
        if (!mediaquery.matches) {
            var image_object = new Image();
            image_object.src = $(this).find("img").attr("src");
            //alert($(this).attr("src"));
            $(".zoomContainer").remove();
            $(this).find("img").elevateZoom({
                cursor: "crosshair",
                zoomWindowWidth:300,
                zoomWindowHeight:300
            });
        }
    });


    $(".TabsContainer .Header .Tab").click(function(){
        var ObjectMe = $(this);
        var Index = Number(ObjectMe.index()) + 1;
        var ObjectTabs = ObjectMe.closest(".TabsContainer").find(".Tabs");
        $(".TabsContainer .Header .Tab").removeClass("Selected");
        ObjectMe.addClass("Selected");
        ObjectTabs.find(".Tab").hide();
        ObjectTabs.find(".Tab:nth-child("+Index+")").show();
    });
    $("input").blur(function(e){
        var ObjectMe = $(this);
        var Value = ObjectMe.val();
        if(ObjectMe.attr("mirror")){
            var Mirror = ObjectMe.attr("mirror");
            var ObjectMirror = $('input#'+Mirror);
            var MirrorValue = ObjectMirror.val();
            var toDisableString = ObjectMe.attr("todisable");
            var toDisable = $("#"+toDisableString);
            if(MirrorValue != ""){
                if(MirrorValue != Value){
                    e.preventDefault;
                    toDisable.hide();
                    ObjectMe.addClass("NotMatching");
                    ObjectMirror.addClass("NotMatching");
                }else{
                    toDisable.show();
                    ObjectMe.removeClass("NotMatching");
                    ObjectMirror.removeClass("NotMatching");
                }
            }
        }else{
            var ID = "";
            if(ObjectMe.attr("id")){
                ID = ObjectMe.attr("id");
                $("input").each(function(index){
                    if($(this).attr("mirror")){
                        var Mirror = $(this).attr("mirror");
                        var ObjectMirror = $('input#'+Mirror);
                        var MirrorValue = ObjectMirror.val();
                        var toDisableString = $(this).attr("todisable");
                        var toDisable = $("#"+toDisableString);
                        if(Mirror == ID){
                            if($(this).val() != Value){
                                e.preventDefault;
                                toDisable.hide();
                                ObjectMe.addClass("NotMatching");
                                $(this).addClass("NotMatching");
                            }else{
                                toDisable.show();
                                ObjectMe.removeClass("NotMatching");
                                $(this).removeClass("NotMatching");
                            }
                        }
                    }
                });
            }
        }
    });
    $(".Middle.ProductsByGroup .Right .Filters .Views .View").click(function(){
        var Type = $(this).attr("type");
        $(".Middle.ProductsByGroup .Right .Filters .Views .View").removeClass("Selected");
        $(this).addClass("Selected");
        switch(Type){
            case "List":
                $(".Middle.ProductsByGroup .Right .Products").addClass("List");
            break;
            case "Box":
                $(".Middle.ProductsByGroup .Right .Products").removeClass("List");
            break;
        }
    });
    $("html").on("click", ".CloseModal", function () {
        CloseModal();
    });


    $("body").on("click",".footer-section1 .empresa span.Title",function(){
        if(isMobile(mediaQuery)==1)
        {
            $('.main-footersection .footer-section1 .empresacontent').show();
            $('.main-footersection .footer-section2 .suma-content').hide();
            $('.main-footersection .footer-section3 .deleite-content').hide();
            $('.main-footersection .footer-section4 .legal-content').hide();
        }
    });
    $("body").on("click",".footer-section2 .suma span.Title",function(){
        if(isMobile(mediaQuery)==1)
        {

            $('.main-footersection .footer-section1 .empresacontent').hide();
            $('.main-footersection .footer-section2 .suma-content').show();
            $('.main-footersection .footer-section3 .deleite-content').hide();
            $('.main-footersection .footer-section4 .legal-content').hide();
        }
    });
    $("body").on("click",".footer-section3 .Deleite span.Title",function(){
        if(isMobile(mediaQuery)==1)
        {
            $('.main-footersection .footer-section1 .empresacontent').hide();
            $('.main-footersection .footer-section2 .suma-content').hide();
            $('.main-footersection .footer-section3 .deleite-content').show();
            $('.main-footersection .footer-section4 .legal-content').hide();
        }
    });
    $("body").on("click",".footer-section4 .Legal span.Title",function(){
        if(isMobile(mediaQuery)==1)
        {
            $('.main-footersection .footer-section1 .empresacontent').hide();
            $('.main-footersection .footer-section2 .suma-content').hide();
            $('.main-footersection .footer-section3 .deleite-content').hide();
            $('.main-footersection .footer-section4 .legal-content').show();
        }
    });

    $('#mostrarMenuT').click(function(){

        var menuTienda = document.getElementById('menuTienda');
        var comprobarT = document.getElementById('comprobarT');
        var menuPerfil = document.getElementById('menuPerfil');
    
        if (comprobarT.value == 0) {
            
            comprobarT.value = 1;
        } else {
            
            comprobarT.value = 0;
        }
    
        //---------------------------------------------------
    
        if (comprobarT.value == 1) {
            
            menuTienda.style.display = 'initial';
            menuPerfil.style.display = 'none';
        } else {
            
            menuTienda.style.display = 'none';
        }
    
    });
    
    $('#mostrarMenuP').click(function(){
    
        var menuPerfil = document.getElementById('menuPerfil');
        var comprobarP = document.getElementById('comprobarP');
        var menuTienda = document.getElementById('menuTienda');
    
        if (comprobarP.value == 0) {
            
            comprobarP.value = 1;
        } else {
            
            comprobarP.value = 0;
        }
    
        //---------------------------------------------------
    
        if (comprobarP.value == 1) {
            
            menuPerfil.style.display = 'initial';
            menuTienda.style.display = 'none';
        } else {
            
            menuPerfil.style.display = 'none';
        }
    
    });
});

/*FUNCTIONS*/
function putCommas ($element) {
    return $element.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function replaceAll( text, busca, reemplaza ){
    while (text.toString().indexOf(busca) != -1)
        text = text.toString().replace(busca,reemplaza);
    return text;
}
function TransformFormatType(InputNumber){
    InputNumber = replaceAll(InputNumber,",","");
    //InputNumber = Number(replaceAll(InputNumber,",","."));
    return InputNumber;
}
function FormatNumber(InputNumber){
    var ArrayInputNumber = InputNumber.toString().split(".");
    var Integers = ArrayInputNumber[0];
    var Decimals = ArrayInputNumber[1];
    if(Decimals == undefined){
        Decimals = "00";
    }else{
        if(Decimals.length == 1){
            Decimals = Decimals + "0";
        }
    }
    var IntegersTemp = "";
    Integers = invertir(Integers);
    var CantNum = 3;
    for(i=0; i<=Integers.length - 1; i++){
        IntegersTemp = IntegersTemp + Integers[i].toString();
        CantNum--;
        if(CantNum == 0){
            IntegersTemp = IntegersTemp + ",";
            CantNum = 3;
        }
    }
    IntegersTemp = invertir(IntegersTemp);
    if(IntegersTemp[0] == ","){
        IntegersTemp = IntegersTemp.substr(1,IntegersTemp.length);
    }
    IntegersTemp = IntegersTemp + "." + Decimals;
    return IntegersTemp;
}
function invertir(cadena) {
    var x = cadena.length;
    var cadenaInvertida = "";

    while (x>=0) {
        cadenaInvertida = cadenaInvertida + cadena.charAt(x);
        x--;
    }
    return cadenaInvertida;
}

function GetElementObject(Element){
    Element = $(Element);
    return Element;
}
function getParameterByName(name) {
    name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
    var regex = new RegExp("[\\?&]" + name + "=([^&#]*)"),
    results = regex.exec(location.search);
    return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));
}
function ShowMessage(Message, Title) {
    if(Title == undefined){
        Title = "Stellar";
    }
    //$('body').css('overflow-y', 'hidden'); //ocultar scrollbars!
    //Crear el fondo negro
    $('<div id="overlay"></div>')
        .css({ 'top': 0, 'opacity': '0' })
        .animate({ 'opacity': '0.6' }, 'slow')
        .appendTo('body');
    var lala = '<div class="header">' +
        Title +'<div class="Boton">' +
        '<img class="CloseModal" src="img/ButtonX.svg" alt="">' +
        '</div>' +
        '</div>' +
        '<div class="body">' +
        Message +
        '</div>';
    $('<div id="dialogo" class="Modal" style="background-color:#ffffff;">'+lala+'</div>')
        .appendTo('body');
    //posicionarDialogo();
}
function CloseModal(){
    $("#myModal").hide();
}


// When the user clicks on the button, open the modal 
$("html").on("click", "#myBtn", function () {
    //modal.style.display = "block";
    $("#myModal").show();
});


$("html").on("click", "#myBtn", function () {
    //modal.style.display = "block";
    $("#myModal").show();
});
$("html").on("click", ".modal-header .close", function () {
    //modal.style.display = "block";
    $("#myModal").hide();
});

var mediaQuery=window.matchMedia("(max-width: 700px)");
function isMobile(x) {
    if (x.matches) { // If media query matches
        return 1;
    } else {
        return 0;
    }
}
function CargarCarrito()
{
    $.ajax({
        url: './includes/QueryPHP/Cart/GetCartList.php',
        global: false,
        type: 'GET',
        data: {Pag: 1},
        beforeSend: function (xhr) {
            xhr.overrideMimeType("text/plain; charset=x-user-defined");
        },
        success: function (data) {
            $("#product-list-header").html(data);
        }
    });
}
function CargarEventos()
{
    $.ajax({
        url: './includes/QueryPHP/Cart/GetEventList.php',
        global: false,
        type: 'GET',
        data: {Pag: 1},
        beforeSend: function (xhr) {
            xhr.overrideMimeType("text/plain; charset=x-user-defined");
        },
        success: function (data) {
            $("#event-list-header").html(data);
        }
    });
}

function CargarSucursales()
{
    $.ajax({
        url: './includes/QueryPHP/Sucursal/GetSucursales.php',
        global: false,
        type: 'GET',
        beforeSend: function (xhr) {
            xhr.overrideMimeType("text/plain; charset=x-user-defined");
        },
        success: function (data) {
            $("#sucursales").html(data);
        }
    });
}



function DeleteProduct($code)
{
    if($code != "")
    {
        ModalWait();
        $.ajax({
            url: 'includes/QueryPHP/Cart/DropProduct.php',
            global: false,
            type: 'GET',
            data: { Product: $code},
            beforeSend: function (xhr) {
                xhr.overrideMimeType("text/plain; charset=x-user-defined");
            },

            success: function (data) {
                //alert(data.trim(),{location:"Cart.php"});
                //window.location = 'Cart.php';
                //CargarCarrito();
                var valorInput = $("#carrito").text();
                var valorOuput = parseInt(valorInput);
                valorOuput=valorOuput-parseInt(1);
                $("#carrito").text(valorOuput);
                CloseModalWait();
            }
        });

    }
}

function DeleteEvent($code)
{
    if($code != "")
    {
        ModalWait();
        $.ajax({
            url: 'includes/QueryPHP/Cart/DropEvent.php',
            global: false,
            type: 'GET',
            data: { Product: $code},
            beforeSend: function (xhr) {
                xhr.overrideMimeType("text/plain; charset=x-user-defined");
            },

            success: function (data) {
                //alert(data.trim(),{location:"Cart.php"});
                //window.location = 'Cart.php';
                //CargarEventos();
                var valorInput = $("#eventcount").text();
                var valorOuput = parseInt(valorInput);
                valorOuput=valorOuput-parseInt(1);
                $("#eventcount").text(valorOuput);
                CloseModalWait();
            }
        });

    }
}

function BuscarProd(){

    var href = "";
    var texto = $("#Buscador").val();
    if(texto.trim() != ""){
        if(getParameterByName("cat") != ""){
            var soloen = $("#cCategoria").is(":checked");
            if(soloen){
                href = href + "?cat="+getParameterByName("cat")+"&desSolo="+texto;
            }else{
                href = href + "?des="+texto;
            }

        }else{
            href = href + "?des="+texto;
        }
        window.location = "Products.php"+href;
    }
}

function BuscarProdMovil(){

    var href = "";
    var texto = $("#BuscadorMovil").val();
    if(texto.trim() != ""){
        if(getParameterByName("cat") != ""){
            var soloen = $("#cCategoria").is(":checked");
            if(soloen){
                href = href + "?cat="+getParameterByName("cat")+"&desSolo="+texto;
            }else{
                href = href + "?des="+texto;
            }

        }else{
            href = href + "?des="+texto;
        }
        window.location = "Products.php"+href;
    }
}
function DisplayLocations()
{
    div=document.getElementById("#sucursales");
    if($("#sucursales").is(":visible"))
    {
        $("#sucursales").hide();
    }
    else
    {
        $("#sucursales").show();
        
    }
}
function DisplayCart()
{
    div=document.getElementById("#cart-contain");
   
    if($("#cart-contain").is(":visible"))
    {
        $("#cart-contain").hide();
    }
    else
    {
        $("#cart-contain").show();       
    }
}
function DisplayEvent()
{
    div=document.getElementById("#event-contain");
   
    if($("#event-contain").is(":visible"))
    {
        $("#event-contain").hide();
    }
    else
    {
        $("#event-contain").show();       
    }
}
function DisplayProfile()
{
    div=document.getElementById("#cart-contain");
   
    if($("#cart-contain").is(":visible"))
    {
        $("#cart-contain").hide();
    }
    else
    {
        $("#cart-contain").show();       
    }
}

function Test()
{
    $menuTienda = $('#menuTienda');
    let Sucursal = $menuTienda.find('.Selected').attr('value');

    $.ajax({
        url: 'includes/QueryPHP/index/LoadCategories.php',
        global: false,
        type: 'GET',
        data: { Sucursal },
        beforeSend: function (xhr) {
            xhr.overrideMimeType("text/plain; charset=utf-8");
        },
        success: function (data) {
            
            // console.log('subgrupos', data);
            $(".lista-categorias").html(data);
        }
    });
}

$('#mostrarMenuT').click(function(){

    var menuTienda = document.getElementById('menuTienda');
    var comprobarT = document.getElementById('comprobarT');
    var menuPerfil = document.getElementById('menuPerfil');

    if (comprobarT.value == 0) {
        
        comprobarT.value = 1;
    } else {
        
        comprobarT.value = 0;
    }

    //---------------------------------------------------

    if (comprobarT.value == 1) {
        
        menuTienda.style.display = 'initial';
        menuPerfil.style.display = 'none';
    } else {
        
        menuTienda.style.display = 'none';
    }

});

$('#mostrarMenuP').click(function(){

    var menuPerfil = document.getElementById('menuPerfil');
    var comprobarP = document.getElementById('comprobarP');
    var menuTienda = document.getElementById('menuTienda');

    if (comprobarP.value == 0) {
        
        comprobarP.value = 1;
    } else {
        
        comprobarP.value = 0;
    }

    //---------------------------------------------------

    if (comprobarP.value == 1) {
        
        menuPerfil.style.display = 'initial';
        menuTienda.style.display = 'none';
    } else {
        
        menuPerfil.style.display = 'none';
    }

});



/*function OpenProfileMenu()
{
    $('.MenuProfile').hide();
}
*/
//isMobile(mediaQuery) // Call listener function at run time
//mediaQuery.addListener(isMobile)

// JavaScript Document