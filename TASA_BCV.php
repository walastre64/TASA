<?PHP
include("conexion/conexionsqlsrv.php");
include("validacion/validacion.php");
conectate();
$conn = conectate();
session_start();
session_destroy();
session_unset();
session_start();
$ano = date("Y");

$valor_dolar = "";
$valor_euro = "";

$valor_dolar = "";
if(isset($_POST['valor_dolar'])){
	$valor_dolar = $_POST['valor_dolar'];}

$valor_euro = "";
if(isset($_POST['valor_euro'])){
	$valor_euro = $_POST['valor_euro'];}
	
	

$qry = "SP_BUS_TASA ";
$rst = sqlsrv_query( $conn, $qry, array(), array("Scrollable"=>"buffered"));
if (! $rst) {  
   echo "Error en la ejecución de la instrucción ".$qry.".\n";
   die( print_r2( sqlsrv_errors(), true));  
   exit;
}


$qrym = "SP_BUS_HISTORICO_MONEDA ";
$rstm = sqlsrv_query( $conn, $qrym, array(), array("Scrollable"=>"buffered"));
if (! $rstm) {  
   echo "Error en la ejecución de la instrucción ".$qrym.".\n";
   die( print_r2( sqlsrv_errors(), true));  
   exit;
}else{
	while( $rowsu = sqlsrv_fetch_array($rstm)){
		
		$consulta_fecha = $rowsu[0];
		$consulta_dia 	= $rowsu[1];
	}
} 




?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<!-- saved from url=(0014)about:internet -->
<html xmlns="http://www.w3.org/1999/xhtml">
    <head>
        <link rel="shortcut icon" href="img/favicon.ico" type="image/x-ico"/>
        <title>TASA - Bahia Supermarket</title>
        <meta name="title" content="Bahia Supermarket - Todo lo qu� buscas en un solo lugar">
        <meta name="description" content="En Bahia Supermarket encontraras los productos de la mejor calidad al mejor precio. Compra f�cil en linea y en minutos y recibe en la puerta de tu casa! ">
        <meta name="keywords" content="supermercado la guaira, licoreria la guaira, panaderia la guaira, farmacia la guaira, supermercados vargas, supermercados la guaira, bahia supermercado, bahia supermarket, tienda bahia, bahia guaira, bahia la guaira, supermercados maiquetia, supermercado abierto cerca de mi, super cerca de mi ubicaci�n, super mas cercano, s�per mercado, supermercados cerca de m�, ">
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <!-- Cambiar Esta Descripcion -->
        <meta name="description" content="" />
        <!-- <meta name="theme-color" content="#180775" /> -->
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <!-- <link rel="shortcut icon" href="img/favicon.png" type="image/png"> -->
        <link rel="stylesheet" type="text/css" href="css/normalize.css">
        <link rel="stylesheet" type="text/css" href="css/wow-alert.css">

        <style type="text/css">
<!--
.TAMANO_LETRA {
	font-family: Arial, Helvetica, sans-serif;
	font-size: 30px;
}
.TAMANO_LETRA_FECHA {
	font-family: Arial, Helvetica, sans-serif;
	font-size: 26px;
}

-->
        </style>
</head>	


<body bgcolor="#ffffff">

<div id="imagen_cetrar" align="center">	
	<div id="T1" align="center"><br />
	    <table width="1107" border="2" cellspacing="0" bordercolor="#666666">
          <tr>
            <td width="1101"><br />
              <img src="img/logos/logo_empresa_3.png" alt="d" width="321" height="92" /><br />
              <br />
              <div align="center"><img src="img/png/T1.png" alt="T1" longdesc="img/png/T1.png" /></div>
              <div align="center">
              <table width="402" border="0" cellpadding="3">
              
			  <?PHP while( $row = sqlsrv_fetch_array( $rst, SQLSRV_FETCH_NUMERIC) ) { ?>

			    <tr>
                  <?PHP if($row[0] == 'USD' ) {?>
					  <td width="285" height="58"><img src="img/png/DOLARES.png" alt="DOLARES" longdesc="img/png/DOLARES.png" /><br /></td>
				  <?PHP }else{?>	  
				  	<td width="285"><img src="img/png/EURO.png" alt="EURO" longdesc="img/png/EURO.png" /><br /></td>
                  <?PHP }?>	
				  <td width="107"><span class="TAMANO_LETRA"><strong><?PHP echo $row[2] ?></strong></span></td>
                </tr>
				
			<?PHP }?>	

				<tr>
					<td colspan="2">&nbsp;</td>
				</tr>					
                <tr>
                  <td colspan="2">&nbsp;</td>
                </tr>
                
                <tr>
                  <td colspan="2"><hr /></td>
                </tr>
                <tr>
                  <td colspan="2"><div align="center"><img src="img/png/fecha_valor.png" alt="FECHA" width="101" height="17" /> <span class="TAMANO_LETRA_FECHA"><strong> &nbsp;&nbsp;<?PHP echo $consulta_dia.", ".$consulta_fecha;?></strong></span></div></td>
                </tr>
              </table>
              </div>              <div align="center"><br />
              <img src="img/png/T4.png" alt="T4" longdesc="img/png/T4.png" /><br />
              <br />
              <br />
                </div></td>
          </tr>
        </table>
	  <br />
      <br />
	  <br />
	  <br />
	  <br />
	  <br />
	  <br />
	</div>	
</div>	
</body>

</html>
