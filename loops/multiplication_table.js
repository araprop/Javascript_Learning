var table = "*\t1\t2\t3\t4\t5\t6\n"; 

    for (var i = 1; i <= 5; i++) {      
      table += i + "\t";                 
      for (var j = 1; j <= 6; j++) {     
        table += (i * j) + "\t";         
      }
      table += "\n";                     
    }