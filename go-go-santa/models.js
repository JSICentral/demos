// JSI low-poly Christmas cast: Santa, tree, reindeer, candy canes, snowman, fairy lights,
// workshop, elf, presents, sleigh. All are to the same scale (Santa is 5.8 tall). Needs three.js r128.
// Each maker returns a THREE.Group standing on y=0 and facing +z.
// group.userData.joints holds the parts to rotate when animating.
const Cast = (() => {
  const C = {
    red:0xd8202c, darkRed:0xa3121f, white:0xe2e0dc, skin:0xeaa685, pink:0xe07a6c, black:0x17171c, brown:0x3b2620, boot:0x26222a,
    gold:0xf5c21c, green:0x1f8a4c, deepGreen:0x146b3c, bark:0x6b4226, fur:0xa9683a, furDark:0x7c4727, cream:0xe9cfa6, antler:0xd9b98a, hoof:0x2c211f, blue:0x2f6fd0,
  };
  const SIGN = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAACICAMAAABA36pVAAAASFBMVEX//uL/+97/9tn/89f/89b/89X+89b+8tX78dTs5sm4wqVuj3IkY0MZXjwXXTsYXDoWXDsWXDoWXDkUXDoWWTkLVTMORywFLBqIxWU2AAAww0lEQVR4Xu1d65qbyo6Fwoc7xba5+P3fdL4l1UUqwKbtTjrJWD/ON5OddFOg0nVpKbt+5CM/KNkP/u6PfOSjgB/5WflYwI/8qHwU8CM/Kh8F/MiPykcBP/Kj8lHAj/yofBTwIz8qHwX8yI/KRwE/8qPyUcC/T8bx73vmQ/ko4N8kdrDX6/U2DX/TQz+WjwL+HWKtHYbrskzTNA3j8nc89Bn5KOBfIHYYpmValqlvIU3bzbCE/4R8FPCPF2uXZen7vm/bOsvzPDd51i3/ihf+KOCfLnZa+q5t6rrM8qKGVHXefhTwI79H7DS0tclNYS51VV5IoID/ig/+WMA/XOzSZmVVV6XXPijg2y54tNb+GdWcjwL+2WKnvi4rNnxeqrLu1xdjwHG0wzDYaZ6n6Xalqs7PykcB/2yxc99oBazqMuvu60uqY4frtECGvu8ptX7px3ynfBTwDxe44EKavyKru/trCmin5Tr0XUc5TdO0bdf/uAZ+FPAPFyQhjXC/pu7m+/3+ShJi575tmzrPssyQ5NnPJzMfBfzTxd6Wri5c/luZpr/fXzSA16nNjCkqVHLKsqrwf/SvaPJ3ynkF5D7kR367DEtfeQWs8xbq95LW2Lmvy1DKIanMj1e0TymgHexgp2WxL6Ze/z/F2u9BrQxLl/s8uIICzq+ZAjsNjVEJdZXXPx4EnlHAYVmmZeq7flnsxwoeCgoc1yGIXZbbt7ytYemy2kWBUMD5VTOAfEYqYGma7tVyzrfJUwW0w3WhHnhT1G03TwNd62+63P+S2GnGRY3S98NLrjIVpYCmea0AQx9t6dvamJDRmG59LZv5TnmmgMO0zF2T5VluLkWed8tytVc7Tv8SJO17ZBn6rm3bjqVt27puviXCGpY2WkDTzK9rtV2ufdd6f14Z5DM/jat5ooADGuG5oRb4pazLooERnOZvuty/Tn53rGCXrqkNXVSqb2RZXlzypv+G7ysVsCyq/g0cgr0uS4gD66y7z9/wfO/JYwUclq7J8yoEDv+7mKxdYMm/53L/KgGC6bVI/UVBxyynAgdFawRaKcs6+w7UirKAxXuFEzvHjLrKm/F339OtPFTAYembvNaJU513Q5td8vqdm3hKXq/7AMHUf1ebabR2pMziUUYxLN1FoAWcfA9qJY0B3zFadukuF1dTLN9U5u+RRwoI/TM+/7o4PaxM3Zj6my73sdhhXF5VITsPbVm3w3e0mQY7TTOnFo9+nF36qnQf1iesgE19RxCos+DmpSaIF7v0oahdmves6ffIAwVE3SiP+mecJ64KFJOqvP2eB9gXOy8L6j6vVBzs1LdZecna4b0yCMFGqG9/pbziYckMJY66it6iqkxV5/X80gm0pGWY15OQK4UKvhZYmZ+vAj7kB7RLK/QvRzBIl5vAGQhvvqXKtSsDKj9N1r7UKKIPVlZvgebsAAu8LAv69k1jsszk7aO6sp36JjNZyDBzU+dADbxeNAmiYkDUAd947+iGeAV8M6H5Jjm2gHbpTPAqZdauXROqAdTE+XU1TLv0TYZP2LxSqB/44uCCLy/2IqB8M8FGcmS1+aWuqyr6Uzug6Kx/NuKVxtc4qrzt567rX23aarmFygl6wW/FgOPUx25Ilf/Cb3hWjhUQHSDvgEvToQUZLSJexDdc7gP/i655XVWvIX/Hm+s4vW4CJygfgPBZTlhksvwxpbXLgrAwKYXaZezv3LOoihqIFcg75opFGi1OHF6JS7zcrlGb6+wPV8BQ/3Qt8Dm2cuqs/Q7vcuSAXe+pMs0wfdWIwRmSl3m5CGKXFrpXXCouqrhBDF9Tofigbbsh0QQ7+WgNFbb7Oo/za6gBLYCkhhbu225T+vPvSdLflEMLSOf2QzD0Qu0wDS2/irI0/f2XueAYfJbF19PItxXQLv0FpfckqfUpLXxtludZvi2FSgVcLWbJ3wjXvIxXYbTgNt+ygElGM7+pPk7G1096qIDD0oV7RzXz4Yp3z+BcGMD7Nz38RsboJl7xoqMHfbxqAWXsEWoqdQGbD+dH+S4krxNd8Laq/J/pv8H3+o87SQWss/ati58UFWfo97tiB9SpXoQHPFLAEAJCAfHuPTCoMmX/6zwwLFDq9r4gQQGrvH0pTJXfyNf0iqxpVzryGDxinTe61Ig7yyi7Zn1LS5TI0h0NxL31o9Oq9pcjnFQs1G9Eyew1XX6kgAIERAqIV0E1wBJTCb+sCuO/Iz5l3t6mLygfBe2+1FXlzfrKS8HvN+h9R/tnSgBHSAEFOi91h95pUID8TqagRMIBL5fSvDwQR7JRwPeCBDJ+PRK2sntNIU4poLOA3jdV+atTMadEuECAP756R0MMeKCAiM0e+x0AC7IsYjf5wrmSini61Mf72JUilvc+rBCZNnzZuG4Oq8x7ad5LqYGV6nuApYqqeDE4PemCKfBwD1+Zev2O+sKBjOMUyj1vK+AtUTUgu6dpug0PddASGUbQQCAAkNWSTsnrkbeTMLFe8+GBv1UBoyuiesRp47p3WKWA72Y0eE9NmRvg/GvzUtH2nAI6PXDvnjKQ1+ztGQkWjKOpLwOGogVMi7bjMKDDh5HYZbk9ylCHeVnnqIGchLFNs7O8HrJQ7n0/eeD/zhz1lKic6LwCHhxWueA3i4rwFDkYQ1xiKnIyMC88dzWQBxZQwSDHaaTsoK6rvJnP30Iv53kgEgX8cuE/1M1SBbQ3ClcaSAsdHBzr3o7YQRXMYuo53myo5Ja6SjQsXYnWESKU01bquSibBeU+5d2PDvuNCmiX3pDxYxFF23G4Ah6+LNPtaX3mpAK6tvXcZplpuq86YAxLPLQ4OubpjD8V6dBTLJSWkDXiYwkPPExD16LDh95aXjZtvwzU7t2P1pJRIF9zktcjqRKFb1t8YxFG+Xyuf52JLg8Pm8SA76TUabWgdCN21k7LDX6GXc2TNOdUDOjH9+yE/ui67XCyxd0L7UHsie88DUs6THNgFNMhMDdkkUIn3a/c/s5gAX3xyKd/tkV/ua4g9cVkdUctjYPszd5s46EFAC65XEiWR3UrAS1A/IMSCpjkwE+4gHbMBB2PDoffGGri+kyHMhwedlIR5RdqOvxA8nVTbCBoQ7hoa+FaiHoB0mwbRokcd0IEcCfke5jNRD1CeQFw3aASOU3Xa/LicRkAKelA6ykyLibIoREy+Tz4YziJUIBEU98NWaibBJNKM0DTbQd8P7GTVB8L/bNc1FbKClFzm+XZ0Wisfg4f3+icNG9jJVfmIMoDj5z4zDe0RrY6g/+sxg3p5dzwSq8wdqoMc04BHx12lSnNaQW0A44wTTAo3gJTVe4SZ5yoKDAAL9+Y3JiiKAoiX3icaT9SQImbaGeqx+HlrKvsgRB/59D3Xd8P06xHh+2MLL3r6izLTeZbVxYoO/yjKznAcKnoJy3Lssbg83KpahzCmELiS1F8utKv7EGwk+BSoIDo4dZ5u/rvzdjuWNmjoKVqgKE/4tqTBeDwpWSDUoU9XCUtGCmpUrThxlxAeFSnU0FIJRn5GCIBjgvoX1zRdXukgBjY3vqAh4d9RQFh1SwdgT6Zv0XkgyNtCCkgxjUyU4FNrgT7Ql3vtCylnFNABZ5V4HQ7wb41TV0y2018PMJxtE19Mez4AK6iF8qlS6I67rouFNBxd3ierJZkPEVVVvWlqsR4BbJ/GPmqQjrR9un8rVNA2QlZuojtJmoKUkHcXsTOabGGBC5AEBKwgui2hOpVe4upq4B2IIfEmU/bdpPo5LJ/uKLiU3s7MdoF7wb/ojb0h9rpZ61w76SrZCaVPDzsCy54mAme6Y4AkKb7lbdb13eBtQH+ABVUnxb7bpZJW5bnFPBqYznuGFwO6hyDwL64wN7m/M5C2NVmRXEpVZ5Oc3ZlBoKcHIbR+zYMrZYmx59J/YuTAKHvRZNS+J2XCw2gNZ3qiI3TGFywc4V26fJY1SNyHtJA/E+Vt3ZfASV6HcNoG3+osxDvnJUCDtPiMIWU+uS5+Hw0udJ1iEwvl6yhXzCME4rgGWCImKrr4NRiU163gqlc2c3zCEs4Xl1J8slhDyJKin52R5ToCtWcvNERamFlFvGSkDH2tUlAHATMfNAleYgHjABUshM7MS9ZYdg3srdVXeWlqAbdWvk45OzIPTDXMZHjlC66Gpauzsk4SQiU6IaVvuY20KRA+JVVbbJWTj/6XnCJuVe6DMPSmxAslzkMr6zxHXT3x9sggKDuMQmJIJ4qD69l/M+FnuHX8m9uK3pYynyohtU5ICEmB5q6MoAcXso6bzmAbzP3cqi4C/TfkQJSwybPWoohZ3wdhJhPDxvtOhWMCF8BqkAqm6RB/BXmr2vywh0BZzC4Rc7KDMgU4pCTeK9+9OkZev4xIFX0Q8u9WBLqpOkTaxP+YkAFeFuct0DM1blEOqHNhdwJKeTm7rhQjY7tRwDsTU4KkB1LxgNcRwzYTS5ZyNmCiqC196CRZZ1vclYn8p+5rltEIrCIwTL/nyrT+CqgHYHcikOt9DFM1hKQECCXzBSFf32UQy5960dv+G+DjVxQw1Bc6/wfEOtAjRly7f0wTVcEkk8PKxSQUppx4AEcTL30mxmWYRm7zKjJyKpCOM/WUocklXF+Bh/sUoWbWj5A0T6C5PdVdIa7A15whs6ZBbsVMSJICxGGBmId03CfX+UCIBybrSqv6f9eGGOyLGtmBkNNPjIAcbJTA/1wFIxVl6p0mBSyCf4SoItzX9fVGzdqW+yXMxLo3PU26q5E0BD658PSFbj1EYkwXpeuTE6L68IGhH66mKSDrs1drPzQE9P1lEYXcW0IcBz8GnFLXkMNW9Lhx4e9M2KHnx7Wn7WvQfxU1/gJ8m3sDObSLTLdMrqQRNo6d9nqIs+ywgT79QgY92Aqzs1WODtkOIVIns5NuBQmC7Q34behMJYZgwiHLZWp5y5LCY99+ci/ZoVCvlwKUzdNw9VHJN/RBxZ5wAvQw8VYnEhFYTPv9MQIZuNMaX9f1xs8B10uYps6AG35tJafnbDZqgjjFPDGsZfMQejXjlAxpMWpcDamRr747fSwNfzr6oKDXwT2sfVC/79H+IT7wX4R4VlWdkscIMFP3B723sVHgj3ltndmcJ2LIsE47uXTfDHylrLHJClzktUtzGmMYHyNekceKmCkBdsDuI9jaIvWdaQcKYPBRV7RNLKrH2OEqGclOWHMIRkEGiYTjLTlpejmFZVH2C3/mdk41G20F/qK2enW1XnecEMCI7uB35FwPDGzxLMeKqAMIXiEcWunY//J6SZhxb1GZtH6EymkNzykgYgkKumfTXhTdZ5hrBN/vSz6SZCqQQFdSZxccFAmaCHtD3l6WFVda1ZQX5D2EdBdRFBUxhCDuSV+Q+i7ubBnz3Mhe+cvFh6cYBv78lgBBZ1cWSgrw3UK9xuIZinoe6ys2WXph/gfkLXyGwPAWBloS9WGzOSmaTsqp5Eg+3Tat1JT2F97WIb13vncgpU4nNDe4FUcZEcG8dSmRZwUx0aOB9dGjKO5eIHbvhqax0/ouVpk5OnAu6FNQNcqM95DkQ1ESwKZZbSPpeFz4+N2vTsbvKTIe8gCOluPAEhb2LKoh/jN9g8rx+IupumoRhYfQl7lGO7AAF2oQOEDOzehoNoVLBzl3Nd1FiXHY9zNo8F0OQ3jAuLUA/ONIJqlPuQQkXfT2mkO4RbVfln/0AcTfpESXLtQHLyKi8MKOEPQ+xD5hDtlUJAario+3Dgsi7OZKpRzJRLvxxEUPMANaDxCt0a3KbyYq0+OM8/iYSCOoWvR0lQmR80T/QH3D8l+TFQflLhXNu1V1sLmh2q6rtyJ/vawem2jAkRZ1WXRx9LF/mH1R73E8oC7UGUMtWTKX+Wm7ToUynw0Q26VuiFqeAY3hrBrwwBd99TCR8WuJ9QcohBzqUpZYSF3yFeTEOjzLFB8KE44dRitDGFYKtNgZDbCmrjGYbnNd1/1ENjKvR8qAqk+7zzLsZUED2mHYWYgTQwUfHcOg45wyrjFj4BlSRq8Dn7gU/SfvA+Go0cO4uD4klUCdTDCU/chZuC0aVmGtRcm0L0cPFTfuQiqMknpOCigDXYcGk67lHKYy2SQIj2suyhegq/xfwD/xc0V7vW6p8rZrfa9HJW8sQWUCogiAN6pvV5vKmI+6ng+4oYZr0uMI+ndKqYCFL6cAt7npIUrHGLEzwX9A6CVSiHOaLtu2DAM8zyrIKXQK1nIneJfUQEhAW6lQ+zctVTFIG6p+Z/ihv0OghO6YbIrjQzT9UZEk9JNjoZxGaYuEBl0WXPlZ13Xe7CKXBO1WwWEtt47amf5yyqbZ3DBfLcR6LqcuTJoszTo/Mvbu3/YDU8v+9eoiQjh8RvU2yVqajpCjKjI0YlCtHPAHGXLvIyNzsE030N2LAoCoo+A5YoA+fHqbBtf+lHXxD16ZJs4uu++LtbNeEokGUZcZJRs6lXm3iGeg+70VvqIowE6pYD4fgO92hylRSjGA3SdTPFw+67sEaq8FVDJvKGfkPRBxCH41yzwScPa1VxfQUQ9220MXxmD6fY8tLOqvHHT7vwdoYAwUBbQOFbSGpnUel9nutaqgb9z2B0FrKrcXOIIZGwN+OsHXDCo0XEGhFQcGLveb+hXOue2hqAGlSnPrXE43/iUHzAXrGNVboQNDB4KFA8w2xGpibJ1DJU1CoDtzlUgPgntFDAWMkiBbku8HhXb+EM086KaBEcbJNHQiG04xlUR9UfGJcFHw0O+uUEqY7qFTX6Vd1EB3bOPvnHJSbCcXAJAn/HUN3EbOexIa/Xo98CIxZI8gl3ZkXKFaL57rH+GNByBl45fdg+b/ka8yyJrUTNx+RauGn0NGVORWcMfcgXLl4iUE2Kl7GJZVcM5DqgSHyugbMjzYYUhjYUoA/ZoPXMf/l6aOXL6oL2UtM8qsUdEoQCjIQqrDPBdgmonvLdUZE/bY5i5i/pM/5L8pUVwUF7KolSIEiJY8ZwrpG7Q8Jge4byr62NGz8wKmFYx+HLK3LbKOqmADpA6TIvrciJlYUM+WjvPYp5m/7CqweiNFn5AL5j48WgChlheLv19vfKUQXxkij68G3SiCAuIVCQGkfvI3ycUvQqRkGTC8TJVRZ61k8TxRU6NRAE5msDKeVEekfZZUaHAAannjiC9yqB/r6l2djkDVCjsfxPq/8/3vejhfIdkwqVQmDpcbRBUBguA9CAgehRA32LnDNstikYTBaTu4V2RkkGhtQW8A1A0OL77ynCAyWBfa08cVmJM2P7RTYwjMJzYi/AGXyGEKnFmjCaFdGlez2MlIcz+EPwzBZSfmIoMCu3i06SyhoeKTR7RI9UKyA6J/J4Y/1UKKMNaXHhF8gfeIndVqRaqqHb2jXw61MNgRrBbPaVX0uDshtMpPFNsd5EdmK3ug4gUJB2R84/PYyaJAhIHz7x0uW8XUUioFJBmFBafiwJUqxYnPT9s0oGhpAdfRI0iDpN8MvKrIVcLL4WVQVVK9ES0dd1JFxzuD9g+UUDlhTarkukwbiYq7yTOIvZetAKKxJPcux+oiogUoZcJqJkVJ7K2UlYu04F9XJX6gdLbP52XoStc/s+7F/Rx3MyRMFJ810JJKu/uo0yOYD3ix4ufFV2wrQLiSw9ocRQo6/mB5CQGjP2xymTQv1CaVrdap57hsCmehyzorDqDFB64shJ/dDnnLFSuIAUUIT7NTAk4XjRJuDm70yHPFFARylG3RiLrpwH4Q0JWZa00ltGmKQWkVWfuewhkCYy5v2H6Dm9ncHD+nDpbdVn2sth+QKXlK3Qh4vkC56AyF0ULBSSTJvEBlDU6JidPyiEasmqQNzYOdhWwKKl7SOxceVFUVBJcpY0huHXnwd0FRW9yXOb5YbXPdOAM1I3iVeb0VrdUCHrgiysekeYUUJXlRVlBTrPAuG+hs48ZUsPvk/uddLI5TH2L7Yt5joBM4OfitMEGUe7RHGP0ppIuezOFmNbp7LVrDX4ldj3K14TsbWcuKsn7vsR3tNN7Iy+jFFB8roDFkm0ekccPS0flao8s1S6Yhn5BP4Phr6auWb/mRAH71jc0EfH78M/J88OmCohSfCQdcIGsVkA9iBIuJXMVqkJgCtjW/Fa7BYdnFjAt5KVdV8LyAAnU30UvBDfVJQ/yG5ZFPcbChzAvAi2RhtHbOsm4WN4E08E6RNL3I8jFJgo9z16+A/agBpebAHYVofi5nL0TZ9CMkjEcgFtLXXCItUZQYM492pL3xMkB5eMRDBQyJonX08NumD74J8h7j76mVCzNyBUSbcoQB9VZ0Zgp6cwOp6meK2Cah+TtTeQFAPE6MtBV5FeuBpUMdfGqvThVJWoVomwjeu9c40hluHLPDp9HwNEOUWc67kaEc2a0VrX+ouBN6uI2l6hdU4h8aPLm5ZCCAxgRvQmhIiLygrDU7u3YYWIQ0Koh+ZdLUUTe+D1mg2eHTS+4i4g0+LFZY8GL+SkCmAXQYVcAJ76Im8qqk28g2Fgd+HojzxUwzUNSYANVxyEgUA2cvhc3RKGupE6SxKsQ84HJDd2FK2NvB/3KVc2OHs23KVA73Y1T5AJpH48FlRJMBWjSUk6QqV6hK0yMOwjhjC8bOW9rl66M2HVlJcZhGOcFEaGoplFmIS4DjG/ySZ8dNglxPIlDgr5dB8lMfbnESxRNLCKAGQmXyEKkwVdhpKkPGOtOKGCShzCEWR3bYlAulCKcuGdWkagilhBnPlBAoFWOWhU0m6c04RHjbEAaPxiw2pMtApWo1wRBDLPmMu6D1CpRQJEbYUrQReyc7yYWcEM+aRn3rvqhUg7IXR4eVitgIN1XFSfTrNdr6JSq2SvMVHCRyBWY0rJO3vZMnj3KVvoxY90JBRS/1GflBxVfkZGH5obqx+SyrKcV0Ieoeqbh6N74mFtGIGJeYmsVxC0FWGdX23YkVUDHTbwhuOCf70HYygrFNxF/GAFhZ5vkDAfsp5tLEI3g3p3ThZHNYVMFDIODsanrio0KibGx4axTOn0mvczaaSIuFhFekLLum5InCjgSGUNyJtPYZEIOJhAQ9JiRhxUAsrNBxaCQqJ5SwEMLCFpiGxjx6ehiEF3Lpt57mmdZn5zHCu5Ud1Z0Ga5B76fMYLTkil8UwEDl2Pkmr59ECS1kd7N3B/TSZ7hccm8Gd7zRs8OmVYZdBXTDeGFLhwu7BoFyrArTI3/RLp9LxZixmwYMWLkH5Qr7buT9CJBKnBukXDBLMfbQ6SbRZCzYziwzcqmAEZmdKqD/oeLuq7UsZn/V0AjuCpoiVPbSI0W2grcUG/xHM6Y7gqKwdHoudkswXkDhOTCqn8NLe4Q03F24wjuhS1w7SKVcuwpIgaKUspGNvt0o8PiwmzIXewM1BU0FPqn3AKDfQIsQpyBouoETrgTSWOVgKGibsBGHqsdHkzcPpuIwbTqAboOneWM1UKU64NMAZ1Fvr4sIzSOZhUAmUTolK5r+0ZUCCmrg/bUspHwWv/M26Eq0+Ola1IDVF4gZqVouPj9eO0r9o3JQDbd+qQrIxyOqtjAJ1fSoVjV+IKusUcDzg+5i+Hqf1DrtppvmLlGh25T+4WElRspjGwi2Kz4eRQ2jBkS3y2Kxuddjuv0018YCEj4WlANxXIDK3Qec9kcKCJ0jPgYa9tPFKIFMHQlX0jYYXsOO5jDHGTI6rYByPZ64dFoBJQp0x3AT2QUuWIFfqbChh2SCKGuJCR7UrM+FgWkA5iol0o6UpnFUDKLroeyHaUAM5yc00TXykyjKHun7GSRRQPyWvg4rLxOYOmv/g8Mm/HKB7U37kg1SojQtKB5CCbLM3R3am4sjfoEI4+PxvIP3faCAoBWiUVEMnYJvY+6VHXCwbQt4B7T9UhaYCxRzxJ54SSmgKlyJ/yLufoJA2SogUT/hgpUX/EqlVvvtRmeSVB5yNgpMQ/r2TjNvKgjE/lDiZRPbGbT9wK45P/oDGA/go9vHouVi20Ap+cSUQMet03u1p/Sh1cCWLCHRkB1rxmYAxoX+PvKqaG2UiwSqLNCEH090x0D10eTDvgLiIzfouBIrQZUAn0LrDMxEtE69Ki/EhCTrtS6ekQ8IYJkIWW6OxIVT+h0Cvr3VfLQnJvxKsZ/yqCjBgqJAdHbnV4iob0lsHxS76dJUEbYzREdDkIHw9eLkGdiiPCCIXbX4UrsMAvoTU/wY073dDvijwyZ4y6DyegCG6/94Z2GOOx6hKmnwkqMNBZ/bkarOgNg5MoD7CoiHlDPVNMgqghXXuwUsLSCHEgFFPalUcmC5ZCBW08QGKg2B2lhAYiZKeNa8PKS70zc/GW85FqWAlAN7mixZf3UQP7W+jHg2Nk9a58Cj3VdXC1CKXP4Pwf/mWZKGMfWixc7LHR/86LBqjk2QwEsoa4yIls5TS0XBHlLqQpECpmgV4Xox9nUxWYu9eYel/10LSOGnzLzIYohB90sFchDs5dX71IV4PimtgKq1ttsMlnPkIZBE2ktEgkyIsnfTdmfnpegq0RFCPBWJaaMsw9m4BNXEv15vZ2BbrZ7VmQPPuH+NmxVdHWav86iuzqXKYYTnnSnsc4dVk7zBTCgEfoyIUG9KyG0w0k0IQhcseGJYLzmgZJiXhncyTOj8aPRwTwHFrff6VZtuFaWvC8a05yE4NXLWWhcDn5QcMtI2Svbi8m7p3eRvVwZaPr+hCWWeeeKiky9lMApMft9nuw2ZQpekVLCyB5JOCPiG0g5Ohlq5Wgsw/CTYBGrwhUL9gplThcwDE06PECgJqKIm89yDkxwddnMgZ5uSEUCPmbMTbnx4beAicwjWEKyKZnBZ1G1DBJVgzsM6PQJUiANvZEcBYxJVVWE6MG8xoxmCUFzVGFSBcg/JimhTBtjTQwUMbh2xNHMt6iSEICN2GUA1Mi5iYIm4BvI8k63RJwqIeCs84dlNkXpGKoYE0lCz7CzoIugyuOicOeDxDemOTimgxohj6ifBruz47cPDHiugGGmPBcnxP6SZ4O4gZm2wMcKjiq6GDB5RQZwx/mwumBSlcej73Q2S7sueBfQqXeW5r3JQ1BcbHbBkU++pJwqi3OtikdI5JEdnJUqIqQUMeDEEZV13I/6fBERmQVBnDLhgot8Dzx7RqcrJ/idrbfTHPrkjQ4U4Ai2Q0Ea4PlzabRqmETO+oODIwI5An0NROARsifsRO/2q9ApjAEm+1N2THB52o4CuMOuXTNBziJ7SyAlpRlygZQtGAc1mIrM7KOC6YAS/pxlictUpOb2WrQKGw1V52917tzIBtcmoSaSA3iAWvMgKbBIi5PG6tnl9McrWUVmd562dMNATIH5MHzag/FkVRW4aBsVzkMK/sstDv+gY9u0EAWQ0gXKvyiMfHA1/hYL+nudxXn2n2m8nbF4HBUcwBwoXrPVk/wbtvUE9grhnAo8Om0LJ/H2QoBsNX2buZDoCE/Voj6pKolDAYQhouXWd92lXo+wooLuUCFAjTwa132L1KesCgQHPua2AZOl2iWPfTCygVkDhtQG1RAFe2ASqziDSRFRbYn46DPnxJNe6BnoUHhZ+vNZGAx1SsqV9kQNGWITuW9l6GscRvW2r/eNwXUApwNcFzHDq18i9Nwy8265X3FdAMXe3HwUeHVamu6LVBEfvq9v4pHIH2TBBE/wZFr1jSivgBWUOUFwAUjs/H7vZUcC4cYo+srNzpIA+9aJ6mEdPUF1gvdE+EMklg4rLLakTkQ/zQIZhwZBiyCJKjssSfI+c+gjsUlxaJ66BBBD4eI1QgiE4GJXWEthAkigvhQjo0TGViwxX+njg99oUWdTcK61X3IiiZQ2ORUTk+1XNo8MmihksoCjtbKYbRlg1UsLFrywLogtVPo8HVOTgSj9zwc4x0r6VNeqU6ddAM0QUUH7oOExCaTIaokq+JXUiqYDE6K+KFBsFpMhTkTK7eJ9QoURg4niGfOjyZI+Vgqgd4Ve1iLIFoa3k8FSSdImBsORnAFy6bw5ShPxONztlt/HsbyEzLveN+cFhDxSQ/jxku1smFzvYeb7uLNhTzeDzm0e8bF2w0znm+Pata0rxrI/6aNbQKyCjx7ARKUEseG8bR8SkAlKVTOmfS5yTodo9BeSf8x/9TgkB28cu0MQ27x1KYJdnkNHCMig8rRVUJOz/j7imH4q2H/v5hGyehRrxvglkXBwXTQ8Oq+FGMWhJyKV3IZ97opP0c7f6YQzoFYCIfJCRoHZBlz/OhKMWEACMqPhNWOyjiNiiMVbOwrtgTJrEjgaz4/OeZ8kJAXIsxwEnrQ3DIWg9U1dG0AWeeK/ibgnSM83WKm92blmpXXpfl8RcgxpPTCZiX9lQqBzl/iMl7DZupgrFski5GtaYYHsU/uf4sAp8HxUQpOmxdXjEZbUjSadB7I46JbtJiKNdQ07AJDglRTiBDpGKoSELxjhaTxsvZI+s8l23pMvtkpD4pygxoagX+9vRZOLXdqDwrAUbrUuDsbkHq7rFVOoRnIlWtNJ+TFVAOxUERsxoiRxE5fACCMcMHHubLB6LhtMhDeuxsEP/I8Fwx1zBZNVFeu4s5zDziCK2Vh0eNlFAH7Ts0Nidk0QBm/nJOvCnMWAw3fSBMMeQmSKr+0iIS7yOV9xAx2FXmLpuBOku9RqiAkrSzlDocvS3KK0bFPXajnIeQcPrmmtTS2PHAo/IZd+6bupcsYBT9WCzqJfqWE2NRU40yB9ajJjv2+acGwkfTCxgIAXQ3IyAKZwLu5VsFJCWM2oOgcRpOooLPXrnCGpMgXnp7NFhlQJGn58WPE+b821h8fE++ucK6MPuyjQTktIBqMBekis2blzQl/2qsjBhcbEXVITwyxKjw3/IRJ0luoUoL/kpS/qEInahkOKGS+2JkoMrrrAKT24c4ThBMcmwoehqWp1noOeLhsfuTrKnMlNDreIQQeqYHBaKaPyvSUocwvV1Td6QsBbcma048DN67lCOwSmYeXRYcvpiya/DP2xSHe6MPpej1spJedQLJko8LNHpe1BAB85OFJ7n/0iHfBhS6hiNZ8VWciYJtDsqYF5f0C1EZ4fZNx1ZEHW5XLpLyyGIutezsYbGZFkK5kLfSLjjV8obyOgFbHLCTqW8m4Xj2offbYRAF8ZkpsU4SPzPuoKicD6nhaZ+RSrGwYiY5OQrLGgz8tZvk6HZcfdviagpRtWPDqstN5Fr0wtL8VgTKMxOiDKdx3ngkewpII2iE9+x6fplwpz+2pWRMxb9dMYrGuxwiu9PaCENggJCQAM8ARcXCgYYdMCKPp6+XuZ5GETVMjJboMqPKWD29xg3oFZ3rB7KMdmMHZjoNcD8xr8CIJHgnD8bag/kBKgNICvNaTp52mkJHUYapVroZMFKQdiZ+BBsGmg71g1RZ6EXK6uwRLa/d1g73CRe+lIVDgSreXDqtu3ORbRHrZWTsg9I9WvPSuAZwFTS+mCrqsvwIbDYsQbUlzWiCpua2Cu0iOv6RZFcEmUHWygsKXWdHRRJxPPqL9sty+Q3MuGdYrEF1oHid6I9LvQfDqzt+lso1kmucOeqZEf7LC7aTsvAN0U/ZlztziwBJ995lAVLYtRuRveYkk3BLmtfxobj5YINjy5WkbN3mxVm4DePyzD4sLSrVPKKh1uohw+KPD/Zq1Se4HssoHiW2pi6bemT86txjMf8IcAM0za07aKqqjxHrzZaJNpK2XSzOnBsweL2c3sgjd0pSok1UfDHsv8vqwqjgJiNMaYgnyr5mt00DFafuh8Z3L83mlXexU0u5emN9dZO0wpDLVVMYYExo/jVHARPF/ZISaMuiWjtMnddG1btUGrmMuFxjpOPVVGEqfeIot8c1mJBZyuhnoizMDVqJ7WnmVaKnZubOSosnpN9QCqxeLPGYYVqcHoADEg8ETo0Y1s30IQM7XapgITYM3nfywMj5vB7RbFee2+HeIL2zOsm97SiNJKxrGiN1ybP6g6U3rGfwhspRQh1YwhgsM111obFQykF/0MZrb0lN0XOtGDw+izfh5dh6YsN3pg2ZoGK25lTbJsyma7YV4WjmKN0LXLgujJY5bffbA+LBZt1LpyGN1l2mdO+lKQseygHhcWTcjgTEsrEYSlgRcMhRNgkophhWcZ1xbJFwsOo9hTnZ6rhofdDH/QL7SRr2nXhLkCdY5zWjoNdsM0B2SLhYVSNmjb8ORPow088BIf6Vd4GpOaXFHBHRPBz3Ah+ILp1zjtB6zzLL00ToNW0XVQN21RVWQcmRJp3ZtuJ2TxyEzisZ3JPD7v0dX5R+3BRusLYbdc2ak8zFnPtjkhtJRkAfIwH2cjBVByN1KjriYoJg6CSchdG/h0ca9VW3MUzCkJ/rldDZf6gV2G/EpYFcPQzRcSP5JfiTxFaHC6upsCEbTMMsLfSGJF6IXEQly/U4olD9KshYIz6edsgpmkzhM30ksOqjWjgae7LmCL3E4cc4/r3xIqFwzozsD1skqdcLrSrApyrdSZYt7BslbbenAoqfoUFRBg4Y3cbU5GSX8tRDETGulFi9KnHeV5XWo/h2f797mmvPrRNr4ov76lZr/T+YA4/HVpktMM8jvO6MkkxfwO6tXVVZs7Le2QX/UOuZNRZN/vmHfPbPX6OZw/Jm5wRlB0NXh8LzWTRI6P2UjdYMekwxGGIwitpCVQ1lIL/XkBVx4W5IO6iADHreueXt4d1Ckg1KUoboWWE8PfvkE6DZatN2zmah2fyC2JAyHAjs0xMpOiT+YrJLs/q1YKhnfu4GNOk4A//yt3OqsIKWRox7u73E+k9xmqxWN1pb0njVdA/EWiBkGuwI0ZTStZ2flLj68UebEdtss7QXzJ92EdALAen7viR0FQ00M61ZPE+K/hw2HObZag+9xEziKqU+yHohJJBoklogrWuVDuImLa4T8tn0GwAYS2Tw5LHxrXGEPcF9Wp8jtVPPUHLYYdRguH62KnXc9BaOSnH1BxY+AfWA1qEzBHefT0c7wwvrMMKmAz2EgQhHJXU+Eb0U8iGnvnoFiUKfN0LjMQlz0qMV+39ejsNXUm/s+AnpTKRaJfSxkO8JSrxBtg28RN8OXPVgkIU94leQCKgwE2rkIPZo2o8iOfCG8LfKfMMWPiOGVNd2V4QnGi8mql9KLhzWDu3mA8oqrptTZa7HWKUTUHLUbXAypcQUR3QaWh5D4/1iB1rICRsPPQeoDKVgZe/u5e6AmmAQSp23yznPvpoF/pAJuP3LyOjRAtm2rPJmue+DxsIdg5EqTZcJ/o7MWchgpZTb/iBDMvCG7LOGYvkwbnH5PtA83UmpiclzIEcjwYiUECNw19SO1XJEftUZHvY/yzQCkCOrNiHyOYAVIBLi7eMfZh+kgNmeLdCsRU1n/VlQOBjerbRs5+u67KewFcn+QGSkgKDVI5uFjtkzydJqMCua88E1PyZ9m2njUMI3NETZUBEfogBwZ2ExCWQWrgNRicdxaEMeMpk0ui0uPIiXgp1LfeOZ63jQMa5Fqho8veggWr82E3J084lV5YNhwXjlDQqoACmzjw1DcL9nQlBefIc6WaXr8XVTwkqGVsNwOnZ5/H8uTOR6MdpnOWG/ZBnfwwpc0yweVfe0SN4muDlhlA0oJlcdMINQO7ohTU3hOo/+44firW3eT8yfi7WXmmyICVclMKHW8g176ooiFeTYf0K8cXeYYndeJlB/osirnulI/jGnCWGff3Se0kV8GuVhacK+JLgY0MN4GT4YHNaxj0nox2uMwwhVOvhayEFS/5GxNY2HWCaQ5gcrWjFwfco4G8Q4kA+tsKAAicj+u39fnhY0mT8vOjTHOs2a/kXD5TwQv4RCni93TgKs3a6ggrqy6eKYmGDT/z7m/+dUQSUj0aXm9wViXhV9Zl0/A+Rx4UDquPJqm1pXjgsafmJCkUqqiWJ7aHngnwnv8YCKv253h5d318ptEKWy7NE3uBbikxvcj4a/ePFzl1bKJgQSmBcA/vCYV/QvpR+illbvvDCfrkC/qjYZfAtRSpOulJZTqP0p4pcf4nYhaq2JgARfuNhk+1MHwVU9neHwQuYztPVoL9FAOxYu/oSOEyd/IbDanaHjwJqGZYRzB6BVYmR9Zpe598QVG17kCH9/sO6+R6WL0LD/20XzHVJgrAygVxhchDknq2G/10CZBLjdX/vYfWumo8CJkLsbi3lIBmo1IkgdzO79G+IHYZ1/O2H1WSdHwXcyHBbVlC5RXqnYTO8+c8INjn+5sNqMP9HAbcCbh3R0v6H6i9/xGH1roldmuFj+edjQCdhv+aMPuc/Y+/25Tcfdn9H20n5/6KA1Fkebnv0Tv+k/M7D6mVJHxd8KK8V+v9S+Y2HBd+J55WPpFQn5f+RBfzILxKFRqBZ1y/EOB8F/Mi7IgnbadTw+gXwyUcBP/KupOsA175/gN1M5KOAH3lT7IAVMmGItmgaTGCchXp8FPAjbwlGBrBUObIDgDYlw8aNUz/3o4AfeUfA6aF5asHdAMDvSVTgRwE/8oaAfrbMc7kwjVGwHwX8yG8QMElmldrQ+lHAj/w+Sfb68o5WMDnkjZxdfiQfF/yRl8XXX0oK+5iaGmTGYF4+SxXxUcCPvCxQwLIGb4+5gCGyahpiKmHM5bnRpI8CfuR1Ya6ZrGwaA7ULBEtf4Cr5KOBHXpdxugLn299XSZy0EoPNuTLgRwE/8pZMyzQEShkwGgHxdhOcC8/kYwE/8pYMdoK9G65Ie1+A+n4U8CNvCmiriGf/pZ/zfxg74X+e1KsAAAAAAElFTkSuQmCC'; // painted sign lettering
  const PLATE = 'data:image/png;base64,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'; // sleigh number plate
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const jit = a => (rnd() - .5) * 2 * a;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const matte = new THREE.MeshStandardMaterial({ vertexColors:true, flatShading:true, roughness:.82, side:THREE.DoubleSide });
  const shiny = new THREE.MeshStandardMaterial({ vertexColors:true, flatShading:true, roughness:.28, metalness:.25, side:THREE.DoubleSide });
  const glow = new THREE.MeshStandardMaterial({ vertexColors:true, flatShading:true, roughness:.35, emissive:0xff1a1a, emissiveIntensity:.18, side:THREE.DoubleSide });

  // triangles -> mesh; every facet gets its own slight shade, which is what sells the look
  function mesh(tris, color, { mat = matte, vary = .07 } = {}) {
    const p = [], c = [], col = new THREE.Color();
    for (const t of tris) {
      const mid = t[0].clone().add(t[1]).add(t[2]).divideScalar(3);
      col.set(typeof color === 'function' ? color(mid) : color).convertSRGBToLinear().multiplyScalar(1 + jit(vary) * 1.6);
      for (const v of t) { p.push(v.x, v.y, v.z); c.push(col.r, col.g, col.b); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
  }
  function skinRings(rings, caps = true) { // join rings of equal length
    const t = [], n = rings[0].length;
    for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) {
      const a = rings[r][i], b = rings[r][(i + 1) % n], c = rings[r + 1][i], d = rings[r + 1][(i + 1) % n];
      if ((r + i) % 2) t.push([a, b, d], [a, d, c]); else t.push([a, b, c], [b, d, c]);
    }
    if (caps) for (const R of [rings[0], rings[rings.length - 1]]) {
      const m = R.reduce((s, v) => s.add(v), V(0, 0, 0)).divideScalar(n);
      R.forEach((v, i) => t.push([v, R[(i + 1) % n], m]));
    }
    return t;
  }
  // stack of ellipses going up: [y, radiusX, radiusZ, centreX, centreZ]
  function loft(rows, n = 10, j = .03, phase = .5) {
    return skinRings(rows.map(([y, rx, rz = rx, cx = 0, cz = 0]) => Array.from({ length:n }, (_, i) => {
      const a = (i + phase) / n * Math.PI * 2;
      return V(cx + Math.sin(a) * rx + jit(j), y + jit(j), cz + Math.cos(a) * rz + jit(j));
    })));
  }
  // tube along points; radius is a number or [across, up]
  function tube(pts, rad, n = 7, j = .015, up = V(0, 0, 1)) {
    const P = pts.map(p => V(...p)); let side = null;
    return skinRings(P.map((p, k) => {
      const d = P[Math.min(k + 1, P.length - 1)].clone().sub(P[Math.max(k - 1, 0)]).normalize();
      if (!side) { side = V(0, 0, 0).crossVectors(d, up); if (side.length() < .1) side.crossVectors(d, V(1, 0, 0)); }
      side.sub(d.clone().multiplyScalar(side.dot(d))).normalize();
      const o = V(0, 0, 0).crossVectors(side, d).normalize(), r = rad[k], [ra, rb] = Array.isArray(r) ? r : [r, r];
      return Array.from({ length:n }, (_, i) => { const a = (i + .5) / n * Math.PI * 2;
        return p.clone().addScaledVector(side, Math.cos(a) * ra + jit(j)).addScaledVector(o, Math.sin(a) * rb + jit(j)); });
    }));
  }
  function blob(x, y, z, rx, ry = rx, rz = rx, detail = 1, j = .06) {
    const g = new THREE.IcosahedronGeometry(1, detail), a = g.attributes.position, seen = {}, t = [];
    const at = i => { const k = [a.getX(i), a.getY(i), a.getZ(i)].map(v => v.toFixed(3)).join();
      return seen[k] || (seen[k] = V(x + a.getX(i) * rx * (1 + jit(j)), y + a.getY(i) * ry * (1 + jit(j)), z + a.getZ(i) * rz * (1 + jit(j)))); };
    for (let i = 0; i < a.count; i += 3) t.push([at(i), at(i + 1), at(i + 2)]);
    return t;
  }
  function slab(pts, z0, z1, bevel = 0) { // extrude a 2D outline, optional bevelled front
    const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
    const ring = (z, k) => pts.map(p => V(c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k, z));
    return skinRings(bevel ? [ring(z0, 1), ring(z1 - bevel, 1), ring(z1, 1 - bevel * 1.6)] : [ring(z0, 1), ring(z1, 1)]);
  }
  const box = (x, y, z, w, h, d) => slab([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], z - d / 2, z + d / 2);
  const group = (x, y, z, ...kids) => { const g = new THREE.Group(); g.position.set(x, y, z); if (kids.length) g.add(...kids); return g; };
  const mirror = pts => pts.map(([x, y, z]) => [-x, y, z]);

  // ------------------------------------------------------------------ SANTA
  function santa() {
    seed = 11; const g = new THREE.Group(), J = {};
    // legs
    for (const s of [-1, 1]) {
      const leg = group(s * .46, 1.15, 0,
        mesh(tube([[0, .15, 0], [s * .03, -.3, .02], [s * .04, -.55, .02]], [.46, .41, .36], 8), C.red),
        mesh(loft([[-.72, .4], [-.62, .46], [-.46, .45], [-.38, .37]], 9, .02), C.white),
        mesh(loft([[-1.15, .34, .34], [-1.0, .36, .36], [-.68, .33, .33]], 8, .015), C.boot),
        mesh(loft([[-1.15, .37, .56, s * .05, .24], [-1.02, .38, .58, s * .05, .24], [-.86, .3, .42, s * .04, .18], [-.76, .2, .22, 0, .06]], 9, .02), C.boot));
      g.add(leg); J[s < 0 ? 'legR' : 'legL'] = leg;
    }
    // body
    const body = group(0, 1.05, 0); g.add(body); J.body = body;
    const rows = [[0, 1.0, .9], [.4, 1.12, 1.03], [.85, 1.16, 1.1], [1.35, 1.1, 1.0], [1.85, 1.0, .8], [2.2, .8, .6], [2.42, .42, .38]];
    const prof = (y, k) => { for (let i = 0; i < rows.length - 1; i++) if (y <= rows[i + 1][0]) { const t = (y - rows[i][0]) / (rows[i + 1][0] - rows[i][0]); return rows[i][k] + (rows[i + 1][k] - rows[i][k]) * t; } return .3; };
    body.add(mesh(loft(rows, 12, .025), C.red));
    body.add(mesh(loft([[-.14, 1.0, .9], [-.08, 1.13, 1.03], [.12, 1.17, 1.07], [.22, 1.07, .98]], 12, .025), C.white));
    const strip = (y0, y1, hw, lift) => { const R = []; for (let i = 0; i <= 5; i++) { const y = y0 + (y1 - y0) * i / 5, z = prof(y, 2) * .966;
      R.push([V(-hw, y, z - .06), V(hw, y, z - .06), V(hw * .9 + jit(.012), y, z + lift), V(-hw * .9 + jit(.012), y, z + lift)]); } return skinRings(R); };
    body.add(mesh(strip(.15, 2.25, .19, .07), C.white));
    const bz = y => prof(y, 2) + .055, bx = y => prof(y, 1) + .055;
    body.add(mesh(loft([[.6, bx(.6), bz(.6)], [.64, bx(.64) + .03, bz(.64) + .03], [.92, bx(.92) + .03, bz(.92) + .03], [.96, bx(.96), bz(.96)]], 12, .004), C.brown));
    const zf = 1.155; // buckle
    body.add(mesh([...box(0, 1.0, zf, .62, .1, .12), ...box(0, .56, zf, .62, .1, .12), ...box(-.27, .78, zf, .1, .36, .12), ...box(.27, .78, zf, .1, .36, .12), ...box(.12, .78, zf + .04, .26, .05, .06)], C.gold, { mat:shiny, vary:.05 }));
    for (const a of [-.62, .62]) { const l = mesh(box(0, .78, 0, .15, .5, .1), C.darkRed); l.position.set(Math.sin(a) * 1.18, 0, Math.cos(a) * 1.13); l.rotation.y = a; body.add(l); }

    // head
    const head = group(0, 2.28, .04); body.add(head); J.head = head;
    head.add(mesh(loft([[0, .34, .34], [.2, .5, .5], [.55, .56, .56], [.95, .55, .55], [1.2, .46, .46]], 10, .015), m => m.y < .75 && m.z > .3 ? C.pink : C.skin));
    head.add(mesh(blob(0, .73, .64, .15, .15, .17, 1, .07), C.pink));
    for (const s of [-1, 1]) {
      head.add(mesh(blob(s * .33, .62, .45, .19, .14, .13, 1, .05), C.pink));
      head.add(mesh(blob(s * .64, .74, .1, .08, .16, .11, 1, .08), C.pink));
      head.add(mesh(tube([[s * .5, 1.05, .2], [s * .56, .8, .2], [s * .58, .5, .2]], [[.1, .13], [.1, .17], [.13, .22]], 6), C.white));
      const m = [[.0, .53, .72], [.2, .55, .74], [.42, .46, .66], [.62, .44, .52], [.76, .58, .44]];
      head.add(mesh(tube(s < 0 ? mirror(m) : m, [.09, [.13, .15], [.11, .13], .075, .012], 7, .012), C.white));
      const b = [[.1, 1.0, .6], [.28, 1.09, .58], [.47, 1.0, .46]];
      head.add(mesh(tube(s < 0 ? mirror(b) : b, [.045, .075, .03], 6, .008), C.white));
    }
    // beard: pointed, sits on the chest
    head.add(mesh(loft([[-.86, .03, .03, 0, .82], [-.62, .24, .16, 0, .76], [-.32, .47, .3, 0, .62], [.02, .66, .44, 0, .42], [.26, .69, .46, 0, .3], [.46, .6, .38, 0, .28]], 12, .06, 0), C.white, { vary:.13 }));
    // hair round the back, down to the collar
    head.add(mesh(loft([[-.02, .3, .16, 0, -.34], [.12, .52, .3, 0, -.3], [.45, .62, .42, 0, -.22], [.85, .63, .44, 0, -.2], [1.12, .58, .42, 0, -.16]], 11, .04), C.white, { vary:.12 }));
    head.add(mesh(blob(0, .4, .67, .12, .06, .06, 0, 0), 0x6b1216));
    // shades: ours are chunky hexagons
    const lens = [[.07, .72], [.12, .95], [.47, .95], [.52, .84], [.42, .64], [.17, .6]];
    for (const s of [-1, 1]) {
      const shade = new THREE.Group(), o = lens.map(([x, y]) => [s * x, y]), cx = s * .3, cy = .79;
      shade.add(mesh(slab(o.map(([x, y]) => [cx + (x - cx) * 1.16, cy + (y - cy) * 1.2]), .6, .69), C.black, { mat:shiny }));
      shade.add(mesh(slab(o, .66, .71, .03), m => (m.x - cx) * .8 + (m.y - cy) > .07 ? 0x59606e : 0x23252d, { mat:shiny, vary:.12 }));
      shade.rotation.y = s * .1; head.add(shade);
      head.add(mesh(tube([[s * .54, .88, .56], [s * .62, .87, .3], [s * .62, .84, .0]], [.035, .035, .03], 5, 0), C.black, { mat:shiny }));
    }
    head.add(mesh(box(0, .88, .67, .16, .07, .07), C.black, { mat:shiny }));
    // hat
    const hat = group(0, 1.08, -.02); hat.rotation.set(-.1, 0, -.05); head.add(hat); J.hat = hat;
    hat.add(mesh(loft([[-.04, .56, .57], [.02, .68, .69], [.2, .7, .71], [.32, .6, .61]], 11, .03), C.white));
    hat.add(mesh(tube([[0, .2, 0], [.0, .52, 0], [.1, .8, -.02], [.34, .97, -.02], [.62, .9, 0], [.82, .62, .04], [.9, .3, .08]], [.58, .52, .43, .33, .24, .16, .08], 9, .025), C.red));
    const bobble = group(.91, .17, .09, mesh(blob(0, 0, 0, .18, .18, .18, 1, .06), C.white)); hat.add(bobble); J.bobble = bobble;

    // arms: shoulder -> elbow -> hand
    const arm = s => {
      const up = group(s * .84, 2.02, 0), low = group(s * .5, -.5, .06), hand = group(0, 0, 0);
      up.add(mesh(blob(0, .02, 0, .335, .335, .335, 1, .02), C.red), mesh(tube([[0, .02, 0], [s * .28, -.26, .03], [s * .5, -.5, .06]], [.36, .35, .32], 8, .02), C.red), low);
      low.add(mesh(blob(0, 0, 0, .315, .315, .315, 1, .015), C.red), hand);
      g.userData; body.add(up); return { up, low, hand };
    };
    const R = arm(-1), L = arm(1);
    const fore = (a, to) => { const d = V(...to), l = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
      a.low.quaternion.copy(q);
      a.low.add(mesh(tube([[0, 0, 0], [0, l * .5, 0], [0, l, 0]], [.33, .32, .29], 8, .02), C.red), mesh(loft([[l - .1, .33], [l - .02, .43], [l + .16, .43], [l + .24, .31]], 9, .025), C.white));
      a.hand.position.y = l + .2; };
    fore(R, [-.2, .72, .22]); fore(L, [-.42, -.3, .62]);
    // right hand throws the horns
    const finger = (x, len, r, lean) => tube([[x, .36, 0], [x + lean * .5, .36 + len * .55, .01], [x + lean, .36 + len, 0]], [r, r * .92, r * .7], 6, .006);
    R.hand.add(mesh(loft([[0, .16, .13], [.14, .21, .14], [.38, .25, .13], [.46, .2, .1]], 8, .012), C.skin),
      mesh(finger(-.18, .42, .075, -.05), C.skin), mesh(finger(.18, .46, .08, .05), C.skin),
      mesh(tube([[-.055, .4, .02], [-.055, .52, .1], [-.05, .42, .2], [-.05, .28, .19]], [.075, .08, .075, .06], 6, .005), C.skin),
      mesh(tube([[.07, .4, .02], [.07, .54, .1], [.065, .43, .21], [.06, .28, .2]], [.075, .08, .075, .06], 6, .005), C.skin),
      mesh(tube([[.2, .12, .06], [.22, .24, .19], [.08, .3, .29], [-.07, .31, .28]], [.085, .085, .075, .055], 6, .005), C.skin));
    R.hand.rotation.y = -.25;
    // left fist rests on the belt
    L.hand.add(mesh(blob(0, .12, 0, .2, .22, .17, 1, .07), C.skin), mesh(tube([[-.12, .06, .1], [-.04, .2, .18], [.08, .26, .16]], [.07, .07, .05], 6, .005), C.skin));
    Object.assign(J, { armR:R.up, foreR:R.low, handR:R.hand, armL:L.up, foreL:L.low, handL:L.hand });
    g.userData.joints = J; g.userData.name = 'Santa'; return g;
  }

  // ------------------------------------------------------------------ TREE
  function tree() {
    seed = 23; const g = new THREE.Group(), J = {}, n = 18;
    g.add(mesh(loft([[0, .52], [.08, .55], [.62, .72], [.7, .74]], 10, .01), C.red), mesh(loft([[.6, .74], [.64, .8], [.76, .8], [.8, .72]], 10, .01), C.gold, { mat:shiny }));
    g.add(mesh(loft([[.76, .7], [.84, .5], [.9, .2]], 9, .03), C.white), mesh(loft([[.6, .24], [1.0, .2], [1.5, .17]], 7, .02), C.bark));
    const top = group(0, 1.0, 0); g.add(top); J.top = top;
    const tiers = [[0, 1.75, 1.35], [.78, 1.48, 1.25], [1.5, 1.2, 1.12], [2.16, .9, 1.0], [2.76, .6, .95]], ball = [C.red, C.gold, C.blue, C.gold, C.red];
    tiers.forEach(([y, r, h], k) => {
      const ph = k * .5, tip = [], mid = [], apex = V(jit(.02), y + h, jit(.02)), under = V(0, y + .28, 0), t = [], snow = [];
      for (let i = 0; i < n; i++) { const a = (i + ph) / n * Math.PI * 2, out = i % 2 === 0, R = out ? r * (1 + jit(.04)) : r * .77;
        tip.push(V(Math.sin(a) * R, y + (out ? -.1 : .12) + jit(.03), Math.cos(a) * R)); mid.push(V(Math.sin(a) * r * (out ? .52 : .43), y + h * .5 + jit(.03), Math.cos(a) * r * (out ? .52 : .43))); }
      for (let i = 0; i < n; i++) { const e = (i + 1) % n;
        t.push([tip[i], tip[e], mid[i]], [tip[e], mid[e], mid[i]], [mid[i], mid[e], apex], [tip[i], tip[e], under]);
        if (i % 2 === 0 && (i / 2 + k) % 3 !== 1) { // snow lying on the end of a branch
          const p = (i + n - 1) % n, up = V(0, .055, 0), q = tip[i].clone().multiplyScalar(1.015).setY(tip[i].y).add(up), m = tip[i].clone().lerp(mid[i], .62 + jit(.12)).add(up),
            l = tip[i].clone().lerp(mid[i], .22).lerp(tip[p], .36).add(up), s = tip[i].clone().lerp(mid[i], .22).lerp(tip[e], .36).add(up);
          snow.push([q, l, m], [q, s, m], [q, l, tip[i]], [q, s, tip[i]], [l, m, tip[i]], [s, m, tip[i]]); } }
      top.add(mesh(t, m => m.y < y + h * .3 ? C.deepGreen : C.green, { vary:.11 }), mesh(snow, C.white));
      for (let i = 0; i < n; i += 4) { const v = tip[i], b = mesh(blob(v.x * .97, v.y - .13, v.z * .97, .125, .125, .125, 1, .02), ball[(i / 4 + k) % 5], { mat:shiny });
        top.add(b, mesh(box(v.x * .97, v.y + .005, v.z * .97, .05, .05, .05), C.gold, { mat:shiny })); }
    });
    // bead garland winding up the tree
    for (let i = 0; i < 64; i++) { const u = i / 63, y = .3 + u * 3.05, a = u * Math.PI * 2 * 4.3; let r = 0;
      for (const [ty, tr, th] of tiers) { const f = (y - ty) / th; if (f >= 0 && f <= 1) r = Math.max(r, f < .5 ? tr * (.86 - f * .7) : tr * .51 * (1 - (f - .5) * 2)); }
      top.add(mesh(blob(Math.sin(a) * (r + .05), y, Math.cos(a) * (r + .05), .05, .05, .05, 0, 0), C.gold, { mat:shiny })); }
    // star
    const star = group(0, 3.86, 0); star.rotation.z = .04; top.add(star); J.star = star;
    const pts = Array.from({ length:10 }, (_, i) => { const a = i / 10 * Math.PI * 2, r = i % 2 ? .19 : .44; return V(Math.sin(a) * r, Math.cos(a) * r, 0); }), st = [];
    for (const z of [-.15, .15]) pts.forEach((p, i) => st.push([p, pts[(i + 1) % 10], V(0, 0, z)]));
    star.add(mesh(st, C.gold, { mat:shiny, vary:.1 }));
    // presents
    const gift = (x, z, w, h, d, r, c, rc) => { const p = group(x, 0, z, mesh(box(0, h / 2, 0, w, h, d), c), mesh(box(0, h * .5, 0, w * .16, h + .03, d + .03), rc), mesh(box(0, h * .5, 0, w + .03, h + .02, d * .16), rc),
        mesh(tube([[0, h, 0], [.13, h + .16, 0], [.24, h + .1, 0], [.02, h + .01, 0]], [.03, .06, .06, .03], 5, 0), rc), mesh(tube([[0, h, 0], [-.13, h + .16, 0], [-.24, h + .1, 0], [-.02, h + .01, 0]], [.03, .06, .06, .03], 5, 0), rc)); p.rotation.y = r; g.add(p); };
    gift(1.08, .72, .68, .52, .6, .5, C.blue, C.white); gift(-1.02, .86, .56, .7, .56, -.35, C.red, C.gold); gift(-.2, 1.28, .5, .34, .44, .15, C.white, C.red);
    g.userData.joints = J; g.userData.name = 'Christmas tree'; return g;
  }

  // ------------------------------------------------------------------ REINDEER
  function reindeer(red = true) {
    seed = 31; const g = new THREE.Group(), J = {};
    const body = group(0, 1.95, 0); g.add(body); J.body = body;
    const belly = m => m.y < -.33 ? C.cream : m.y > .42 ? C.furDark : C.fur;
    body.add(mesh(tube([[0, .06, -1.2], [0, .1, -1.02], [0, .06, -.55], [0, -.02, .05], [0, .04, .6], [0, .14, .98], [0, .18, 1.14]], [.2, [.46, .5], [.58, .6], [.56, .6], [.56, .64], [.44, .54], [.2, .28]], 10, .03, V(0, 1, 0)), belly));
    const tail = group(0, .32, -1.16, mesh(tube([[0, 0, .05], [0, .14, -.14], [0, .3, -.18]], [.1, .13, .02], 6), m => m.z < -.1 ? C.white : C.furDark)); body.add(tail); J.tail = tail;
    // legs: hip -> knee
    for (const [x, z, k] of [[-.34, .72, 'FR'], [.34, .72, 'FL'], [-.36, -.78, 'BR'], [.36, -.78, 'BL']]) {
      const back = z < 0, b = back ? .16 : -.02, leg = group(x, -.18, z), low = group(0, -.78, back ? -.12 : .02);
      leg.add(mesh(tube([[0, .16, 0], [0, -.3, back ? .06 : .02], [0, -.8, back ? -.12 : .02]], [[.24, back ? .36 : .28], [.2, back ? .26 : .21], .125], 7, .015), C.fur), low);
      low.add(mesh(tube([[0, .04, 0], [0, -.42, b * .4], [0, -.76, b * .45]], [.125, .095, .1], 6, .008), C.furDark), mesh(loft([[-.99, .15, .19, 0, b * .5 + .04], [-.86, .14, .16, 0, b * .5 + .02], [-.74, .105, .11, 0, b * .5]], 7, .006), C.hoof));
      body.add(leg); J['leg' + k] = leg; J['knee' + k] = low;
    }
    // neck
    const neck = group(0, .32, .86); body.add(neck); J.neck = neck;
    neck.add(mesh(tube([[0, -.25, -.12], [0, .15, .14], [0, .55, .33], [0, .95, .42]], [[.42, .5], [.34, .4], [.27, .31], [.25, .27]], 9, .025, V(0, 0, 1)), m => m.z > .42 && m.y < .7 ? C.cream : C.fur));
    // scarf, with a bell
    neck.add(mesh(tube(Array.from({ length:11 }, (_, i) => { const a = i / 10 * Math.PI * 2; return [Math.sin(a) * .37, .33 - Math.cos(a) * .13, .22 + Math.cos(a) * .43]; }), Array(11).fill([.1, .13]), 6, .012, V(0, 1, 0)), C.red));
    neck.add(mesh(tube([[.2, .26, .58], [.28, -.02, .7], [.3, -.34, .7]], [[.1, .05], [.13, .05], [.15, .05]], 5, .008), C.red), mesh(box(.3, -.38, .7, .3, .07, .09), C.white));
    neck.add(mesh(blob(-.02, .08, .74, .12, .12, .12, 1, .01), C.gold, { mat:shiny }));
    // head
    const head = group(0, .98, .42); neck.add(head); J.head = head; head.rotation.x = .12;
    head.add(mesh(tube([[0, .1, -.3], [0, .12, -.14], [0, .1, .14], [0, -.02, .46], [0, -.08, .74], [0, -.08, .86]], [.16, [.33, .32], [.35, .35], [.25, .25], [.22, .2], [.12, .11]], 9, .015, V(0, 1, 0)), m => m.z > .5 || (m.y < -.1 && m.z > .1) ? C.cream : C.fur));
    const nose = group(0, .02, .87, mesh(blob(0, 0, 0, .15, .14, .13, 1, .02), red ? 0xe8202a : 0x2a1c1a, { mat:red ? glow : shiny })); head.add(nose); J.nose = nose;
    head.add(mesh(tube([[-.11, -.2, .72], [0, -.225, .8], [.12, -.18, .72]], [.012, .018, .012], 4, 0), C.hoof));
    for (const s of [-1, 1]) {
      head.add(mesh(blob(s * .27, .19, .29, .085, .115, .08, 1, .01), C.black, { mat:shiny }), mesh(blob(s * .305, .235, .355, .026, .03, .022, 0, 0), C.white));
      const br = [[.17, .37, .3], [.27, .385, .26], [.35, .32, .16]]; head.add(mesh(tube(s < 0 ? mirror(br) : br, [.03, .045, .02], 5, 0), C.furDark));
      const ear = group(s * .3, .24, -.1); ear.add(mesh(tube([[0, 0, 0], [s * .24, .08, -.03], [s * .5, .06, -.08]], [[.07, .06], [.06, .15], [.012, .02]], 6, .006, V(0, 1, 0)), C.fur), mesh(tube([[s * .06, .015, .05], [s * .24, .08, .035], [s * .4, .065, -.02]], [[.02, .03], [.02, .085], [.01, .015]], 5, 0, V(0, 1, 0)), C.pink)); head.add(ear); J[s < 0 ? 'earR' : 'earL'] = ear;
      const A = (p, r) => mesh(tube(s < 0 ? mirror(p) : p, r, 6, .008), C.antler), ant = group(0, 0, 0,
        A([[.14, .36, -.06], [.24, .66, -.16], [.5, .92, -.22], [.66, 1.24, -.16], [.6, 1.58, -.04]], [.075, .07, .062, .052, .015]),
        A([[.22, .6, -.14], [.26, .78, .06], [.24, .98, .16]], [.055, .045, .012]),
        A([[.5, .92, -.22], [.78, 1.0, -.2], [.98, 1.2, -.12]], [.055, .045, .012]),
        A([[.65, 1.22, -.16], [.86, 1.38, -.18], [.94, 1.58, -.14]], [.048, .038, .012]),
        A([[.62, 1.3, -.14], [.44, 1.44, -.12], [.36, 1.62, -.06]], [.042, .034, .012])); head.add(ant); J[s < 0 ? 'antlerR' : 'antlerL'] = ant;
    }
    head.add(mesh(tube([[0, .36, -.18], [.02, .54, -.06], [.0, .5, .12]], [.12, .09, .015], 5, .012), C.furDark)); // quiff
    g.userData.joints = J; g.userData.name = 'Reindeer'; return g;
  }
  // ------------------------------------------------------------------ CANDY CANES
  function candyCane(h = 4.2, r = .23) { // one cane, foot at the origin, hook towards +x
    const g = new THREE.Group(), P = [], n = 8, hook = h * .17, top = h - hook - r;
    for (let i = 0; i <= 17; i++) P.push(V(0, top * i / 17, 0));
    for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI * 1.12; P.push(V(hook - Math.cos(a) * hook, top + Math.sin(a) * hook, 0)); }
    const rings = P.map((p, k) => { const d = P[Math.min(k + 1, P.length - 1)].clone().sub(P[Math.max(k - 1, 0)]).normalize(), o = V(d.y, -d.x, 0), end = k === 0 || k === P.length - 1 ? .72 : 1;
      return Array.from({ length:n }, (_, i) => { const a = i / n * Math.PI * 2 + k * .66; return p.clone().addScaledVector(o, Math.cos(a) * r * end).add(V(0, 0, Math.sin(a) * r * end)); }); });
    const red = [], white = [];
    for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) { const a = rings[k][i], b = rings[k][(i + 1) % n], c = rings[k + 1][i], d = rings[k + 1][(i + 1) % n];
      (i % 4 < 2 ? red : white).push([a, b, d], [a, d, c]); }
    white.push(...skinRings([rings[0], rings[0]]).slice(-n), ...skinRings([rings[rings.length - 1], rings[rings.length - 1]]).slice(-n));
    g.add(mesh(red, C.red, { vary:.08 }), mesh(white, C.white, { vary:.06 })); return g;
  }
  function candyCanes() {
    seed = 43; const g = new THREE.Group(), J = {};
    const a = candyCane(4.75), b = candyCane(4.75); // crossed, hooks outwards
    a.position.set(-.78, .05, .24); a.rotation.z = -.36; b.position.set(.78, .05, -.24); b.rotation.set(0, Math.PI, -.36); g.add(a, b); J.caneR = a; J.caneL = b;
    g.add(mesh(loft([[0, 1.5, 1.05], [.16, 1.42, .98], [.36, 1.08, .72], [.48, .55, .36]], 12, .05), C.white, { vary:.1 }));
    const bow = group(0, 2.1, .56); g.add(bow); J.bow = bow;
    for (const s of [-1, 1]) {
      const m = p => s < 0 ? mirror(p) : p;
      bow.add(mesh(tube(m([[0, 0, 0], [.3, .2, .04], [.62, .27, .02], [.72, .02, 0], [.6, -.17, .02], [.28, -.08, .04], [0, 0, 0]]), [[.1, .07], [.17, .06], [.17, .06], [.17, .06], [.17, .06], [.15, .06], [.1, .07]], 6, .01), C.green, { vary:.11 }));
      bow.add(mesh(tube(m([[.05, -.05, 0], [.26, -.45, .06], [.4, -.95, .0]]), [[.08, .05], [.13, .05], [.19, .045]], 6, .01), C.deepGreen, { vary:.11 }));
    }
    bow.add(mesh(blob(0, 0, .06, .17, .16, .13, 1, .05), C.green));
    const bell = group(0, -.2, .16, mesh(loft([[-.34, .2], [-.29, .19], [-.12, .13], [-.02, .07]], 8, .004), C.gold, { mat:shiny }), mesh(blob(0, -.35, 0, .06, .06, .06, 0, 0), C.gold, { mat:shiny })); bow.add(bell); J.bell = bell;
    g.userData.joints = J; g.userData.name = 'Candy canes'; return g;
  }

  // ------------------------------------------------------------------ SNOWMAN
  function snowman() {
    seed = 59; const g = new THREE.Group(), J = {}, snow = { vary:.09 }, coal = { mat:shiny, vary:.15 };
    g.add(mesh(loft([[0, 1.5], [.08, 1.52], [.2, 1.25]], 12, .05), C.white, snow), mesh(blob(0, 1.12, 0, 1.28, 1.14, 1.24, 2, .03), C.white, snow));
    const body = group(0, 2.0, 0, mesh(blob(0, .55, 0, .95, .88, .92, 2, .03), C.white, snow)); g.add(body); J.body = body;
    for (const [y, z] of [[.95, .845], [.58, .95], [.2, .87]]) body.add(mesh(blob(0, y, z, .09, .09, .06, 0, .08), C.black, coal));
    g.add(mesh(blob(0, 1.62, 1.16, .09, .09, .06, 0, .08), C.black, coal));
    const head = group(0, 1.28, 0, mesh(blob(0, .48, 0, .69, .65, .67, 2, .025), C.white, snow)); body.add(head); J.head = head;
    for (const s of [-1, 1]) {
      head.add(mesh(blob(s * .24, .64, .6, .085, .1, .06, 1, .05), C.black, coal), mesh(blob(s * .24 + .025, .68, .655, .022, .025, .015, 0, 0), C.white));
      const b = [[.13, .83, .58], [.25, .88, .55], [.38, .82, .5]]; head.add(mesh(tube(s < 0 ? mirror(b) : b, [.02, .03, .015], 5, .004), C.bark));
    }
    for (let i = 0; i < 7; i++) { const a = (i - 3) * .235, y = .33 - Math.cos(a * 1.35) * .13; head.add(mesh(blob(Math.sin(a) * .62, y + .02, Math.cos(a) * .62 * Math.sqrt(1 - ((y - .46) / .75) ** 2) + .035, .048, .048, .04, 0, .1), C.black, coal)); }
    const nose = group(0, .5, .6, mesh(tube([[0, 0, -.05], [.01, .0, .2], [.0, .02, .42], [.03, .05, .68]], [.12, .1, .06, .008], 7, .008), 0xf07c1e, { vary:.1 })); head.add(nose); J.nose = nose;
    // scarf in blue, so he stands out next to the red team
    const ring = Array.from({ length:13 }, (_, i) => { const a = i / 12 * Math.PI * 2; return [Math.sin(a) * .63, 1.31 + Math.cos(a) * -.03, Math.cos(a) * .62]; });
    body.add(mesh(tube(ring, Array(13).fill([.13, .15]), 7, .015, V(0, 1, 0)), C.blue, { vary:.11 }));
    const tail = group(.36, 1.24, .62, mesh(tube([[0, .08, 0], [.07, -.3, .2], [.1, -.82, .26]], [[.13, .06], [.17, .055], [.19, .05]], 6, .01), C.blue, { vary:.11 }), mesh(box(.085, -.62, .245, .37, .08, .13), C.white), mesh(box(.105, -.86, .265, .4, .08, .13), C.white)); tail.rotation.z = .1; body.add(tail); J.scarf = tail;
    // stick arms: the right one waves
    const arm = (s, to) => { const A = group(s * .8, .82, .05), t = (p, r) => mesh(tube(p.map(([x, y, z]) => [x * s, y, z]), r, 6, .01), C.bark, { vary:.12 }), [x, y, z] = to;
      A.add(t([[-.15, -.05, 0], [x * .5, y * .42, z * .5], [x, y, z]], [.07, .06, .045]), t([[x * .95, y * .95, z], [x + .12, y + .26, z + .03], [x + .1, y + .42, z + .05]], [.04, .032, .01]),
        t([[x * .95, y * .95, z], [x + .24, y + .12, z + .04], [x + .4, y + .2, z + .02]], [.04, .032, .01]), t([[x * .95, y * .95, z], [x - .08, y + .2, z + .08], [x - .17, y + .34, z + .1]], [.035, .028, .01]), t([[x * .55, y * .47, z * .5], [x * .75, y * .5 - .16, z * .6 + .08]], [.035, .008])); body.add(A); return A; };
    J.armR = arm(-1, [.85, .72, .15]); J.armL = arm(1, [.98, -.1, .3]);
    // top hat with holly
    const hat = group(.04, 1.0, -.04); hat.rotation.set(-.08, 0, -.13); head.add(hat); J.hat = hat;
    hat.add(mesh(loft([[0, .78], [.045, .8], [.09, .77]], 12, .01), C.black, { vary:.2 }), mesh(loft([[.06, .5], [.5, .49], [.82, .55], [.86, .52]], 11, .012), C.black, { vary:.25 }), mesh(loft([[.09, .525], [.27, .52]], 11, .004), C.red));
    for (const s of [-1, 1]) hat.add(mesh(tube([[-.12, .25, .51], [-.12 + s * .13, .31, .56], [-.12 + s * .29, .3, .5]], [[.02, .03], [.09, .035], .008], 5, .01), C.green, { vary:.14 }));
    for (const [x, y] of [[-.16, .23], [-.07, .23], [-.115, .31]]) hat.add(mesh(blob(x, y, .57, .05, .05, .05, 0, 0), C.red, { mat:shiny }));
    g.userData.joints = J; g.userData.name = 'Snowman'; return g;
  }

  // ------------------------------------------------------------------ FAIRY LIGHTS
  const BULBS = [0xff2a36, 0xffc21a, 0x2fd35c, 0x2f8bff, 0xff5fc0];
  let halo;
  function haloTex() { if (halo) return halo; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 2, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(.3, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return halo = new THREE.CanvasTexture(c); }
  // a sagging string between any two points; reuse it to dress a roof, a sleigh or a reindeer
  function lightString(from, to, sag = .8, count = 9, first = 0) {
    const g = new THREE.Group(), A = V(...from), B = V(...to), at = u => A.clone().lerp(B, u).add(V(0, -sag * 4 * u * (1 - u), 0)), bulbs = [], N = count * 2;
    g.add(mesh(tube(Array.from({ length:N + 1 }, (_, i) => at(i / N).toArray()), Array(N + 1).fill(.032), 5, .004), 0x174a2e));
    for (let i = 0; i < count; i++) {
      const c = BULBS[(i + first) % 5], mat = new THREE.MeshStandardMaterial({ color:new THREE.Color(c).convertSRGBToLinear().multiplyScalar(.55), emissive:new THREE.Color(c).convertSRGBToLinear(), emissiveIntensity:.5, flatShading:true, roughness:.3, side:THREE.DoubleSide });
      const b = group(...at((i + .5) / count).toArray(), mesh(loft([[-.17, .07], [0, .075]], 7, 0), 0x174a2e), mesh(loft([[-.52, .02], [-.44, .09], [-.32, .135], [-.22, .12], [-.15, .07]], 7, .004), 0xffffff, { mat }));
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map:haloTex(), color:new THREE.Color(c).convertSRGBToLinear(), blending:THREE.AdditiveBlending, transparent:true, depthWrite:false })); sp.position.y = -.33; sp.scale.setScalar(1.15); b.add(sp);
      b.rotation.z = jit(.12); g.add(b); bulbs.push({ bulb:b, mat, halo:sp, n:i + first });
    }
    g.userData.bulbs = bulbs; return g;
  }
  function twinkle(bulbs, t) { // chase for a while, then sparkle
    const chase = t % 9 < 5;
    for (const b of bulbs) { const v = chase ? .5 + .5 * Math.cos((b.n / 5 - t * .55) * Math.PI * 2 * 1) : .5 + .5 * Math.sin(t * 3.1 + b.n * 2.4), k = .1 + .9 * v * v;
      b.mat.emissiveIntensity = k * .95; b.halo.material.opacity = k * .8; b.bulb.rotation.x = Math.sin(t * 1.4 + b.n) * .1; }
  }
  function fairyLights() {
    seed = 71; const g = new THREE.Group(), J = {}, W = 2.15, bulbs = [];
    for (const s of [-1, 1]) { // snowy posts to hang them on
      const p = group(s * W, 0, 0, mesh(loft([[0, .52], [.12, .5], [.27, .3], [.32, .16]], 10, .04), C.white, { vary:.1 }), mesh(loft([[.1, .15], [1.6, .13], [3.2, .125], [4.35, .12]], 7, .012), C.bark, { vary:.12 }),
        mesh(loft([[4.33, .13], [4.37, .24], [4.46, .23], [4.57, .1]], 9, .02), C.white), mesh(box(-s * .12, 4.12, 0, .16, .07, .07), C.gold, { mat:shiny }), mesh(box(-s * .12, 2.5, 0, .16, .07, .07), C.gold, { mat:shiny }));
      g.add(p); J[s < 0 ? 'postR' : 'postL'] = p; }
    [[4.12, .75, 9, 0], [2.5, .7, 9, 2]].forEach(([y, sag, n, f], i) => { const l = lightString([-W + .17, y, 0], [W - .17, y, 0], sag, n, f); g.add(l); bulbs.push(...l.userData.bulbs); J['string' + (i + 1)] = l; });
    g.userData.update = t => twinkle(bulbs, t);
    g.userData.joints = J; g.userData.name = 'Fairy lights'; return g;
  }
  // ------------------------------------------------------------------ PRESENTS
  // present(kind, {wrap, ribbon, stripe, scale, bow}) stands on y=0, centred. userData.top is the height
  // to put the next one at, so stacking is: b.position.y = a.position.y + a.userData.top
  function ribbonBow(c, k = 1) {
    const g = new THREE.Group();
    for (const s of [-1, 1]) for (const [z, l] of [[.04, 1], [-.05, .72]]) { const p = [[0, .02, z], [.14 * l, .19 * l, z * 2], [.32 * l, .2 * l, z * 2.4], [.33 * l, .04, z * 2], [0, .02, z]];
      g.add(mesh(tube(s < 0 ? mirror(p) : p, [[.05, .025], [.09, .025], [.09, .025], [.09, .025], [.05, .025]], 5, .003), c, { vary:.12 })); }
    g.add(mesh(blob(0, .05, 0, .075, .065, .075, 0, .05), c)); g.scale.setScalar(k); return g;
  }
  const KINDS = ['cube', 'tall', 'flat', 'long', 'hatbox', 'hexagon', 'prism', 'ball', 'cracker', 'sack', 'guitar'];
  function present(kind, { wrap = C.red, ribbon = C.gold, stripe = null, scale = 1, bow = true } = {}) {
    const g = new THREE.Group(), add = (...m) => g.add(...m), R = { mat:shiny, vary:.06 }; let top = 1, by = null, bk = 1;
    const boxed = (w, h, d) => {
      const n = stripe === null ? 1 : Math.max(3, Math.round(w / .16) | 1), a = [], b = [];
      for (let i = 0; i < n; i++) (i % 2 ? b : a).push(...box(-w / 2 + w * (i + .5) / n, h / 2, 0, w / n, h, d));
      add(mesh(a, wrap)); if (b.length) add(mesh(b, stripe));
      const t = Math.min(w, d) * .17; add(mesh(box(0, h / 2, 0, t, h + .02, d + .03), ribbon, R), mesh(box(0, h / 2, 0, w + .03, h + .02, t), ribbon, R)); top = by = h + .01; bk = .75 + Math.min(w, d) * .55; };
    if (kind === 'cube') boxed(1.1, 1.05, 1.1);
    else if (kind === 'tall') boxed(.8, 1.75, .8);
    else if (kind === 'flat') boxed(1.8, .36, 1.25);
    else if (kind === 'long') boxed(2.1, .52, .62);
    else if (kind === 'hatbox') { add(mesh(loft([[0, .7], [.82, .72]], 14, 0), wrap), mesh(loft([[.68, .78], [.94, .78]], 14, 0), stripe || ribbon)); for (const r of [0, Math.PI / 2]) { const m = mesh([...box(0, .945, 0, 1.58, .03, .16), ...box(.785, .81, 0, .03, .3, .16), ...box(-.785, .81, 0, .03, .3, .16)], ribbon, R); m.rotation.y = r; add(m); } top = by = .96; bk = 1.15; }
    else if (kind === 'hexagon') { add(mesh(loft([[0, .74], [.5, .74]], 6, 0), wrap), mesh(loft([[.5, .74], [.62, .74]], 6, 0), stripe || wrap), mesh(loft([[.2, .755], [.34, .755]], 6, 0), ribbon, R)); top = by = .62; }
    else if (kind === 'prism') { const o = [[-.55, 0], [.55, 0], [0, .92]], k = (z0, z1, c, s = 1) => { const m = mesh(slab(o.map(([x, y]) => [x * s, .3 + (y - .3) * s]), z0, z1), c); m.rotation.y = Math.PI / 2; add(m); };
        for (let i = 0; i < 5; i++) k(-1 + i * .4, -.6 + i * .4, i % 2 && stripe ? stripe : wrap); k(-.09, .09, ribbon, 1.035); top = .92; by = .93; bk = .9; }
    else if (kind === 'ball') { add(mesh(blob(0, .62, 0, .66, .62, .66, 1, .02), wrap), mesh(loft([[1.12, .3], [1.24, .1], [1.3, .11], [1.62, .36]], 9, .05), stripe || wrap), mesh(loft([[1.2, .14], [1.31, .14]], 9, 0), ribbon, R)); top = 1.6; }
    else if (kind === 'cracker') { const t = p => { const m = mesh(...p); m.rotation.z = Math.PI / 2; m.position.y = .36; add(m); }; t([loft([[-.55, .34], [.55, .34]], 10, 0), wrap]); t([loft([[-.12, .35], [.12, .35]], 10, 0), ribbon, R]);
        for (const s of [-1, 1]) { t([loft([[s * .55, .34], [s * .72, .1], [s * .8, .11], [s * 1.18, .36]], 10, .02), stripe || wrap]); t([loft([[s * .71, .125], [s * .8, .125]], 10, 0), ribbon, R]); } top = .7; }
    else if (kind === 'sack') { add(mesh(loft([[0, .75], [.12, .98], [.55, 1.05], [1.05, .86], [1.42, .48], [1.6, .26]], 11, .045), wrap), mesh(loft([[1.55, .3], [1.68, .3]], 9, .01), ribbon, R), mesh(loft([[1.66, .25], [1.8, .4], [2.02, .5], [2.0, .3]], 11, .05), stripe || C.white)); top = 1.95; }
    else if (kind === 'guitar') { // nobody will ever guess what this is
      const o = Array.from({ length:18 }, (_, i) => { const a = i / 18 * Math.PI * 2, y = Math.cos(a), r = y > 0 ? .56 - .1 * Math.cos(a * 2.6) : .74; return [Math.sin(a) * r, .82 + y * (y > 0 ? .78 : .8)]; });
      add(mesh(slab(o, -.17, .17), wrap), mesh(slab([[-.13, 1.4], [.13, 1.4], [.11, 2.75], [-.11, 2.75]], -.1, .1), wrap), mesh(slab([[-.13, 2.7], [.13, 2.7], [.24, 3.25], [-.24, 3.25]], -.09, .09), stripe || wrap),
        mesh(box(0, 1.34, 0, 1.06, .13, .37), ribbon, R), mesh(box(0, .75, 0, .13, 1.6, .37), ribbon, R)); by = 1.36; top = 3.25; }
    if (by !== null && bow) { const b = ribbonBow(ribbon, bk); b.position.set(0, by, kind === 'guitar' ? .2 : 0); if (kind === 'guitar') b.rotation.x = 1.2; add(b); g.userData.bow = b; }
    g.scale.setScalar(scale); g.userData.top = top * scale; g.userData.kind = kind; return g;
  }
  function presents() {
    seed = 83; const g = new THREE.Group(), J = {}, P = 0x7b3fa0, T = 0x149a9a, all = [];
    const put = (kind, x, z, r, o, on) => { const p = present(kind, o); p.position.set(x, on ? on.position.y + on.userData.top : 0, z); p.rotation.y = r; g.add(p); all.push(p); return p; };
    // left: a stack
    let a = put('cube', -1.75, -.25, .25, { wrap:C.red, ribbon:C.gold, scale:1.35, bow:false }), b = put('flat', -1.72, -.25, -.2, { wrap:C.white, stripe:C.green, ribbon:C.red, scale:.85, bow:false }, a);
    a = put('hatbox', -1.75, -.25, .1, { wrap:C.blue, stripe:C.white, ribbon:C.red, scale:.78, bow:false }, b); put('cube', -1.75, -.25, .6, { wrap:C.gold, ribbon:P, scale:.62 }, a);
    // middle and right
    put('guitar', -.15, -1.05, .08, { wrap:C.green, stripe:C.red, ribbon:C.gold, scale:1.22 }).rotation.x = -.06;
    put('sack', 1.75, -.75, 0, { wrap:C.red, stripe:C.white, ribbon:C.gold, scale:1.12 });
    a = put('long', .15, .35, .08, { wrap:P, ribbon:C.gold, scale:.98, bow:false }); put('hexagon', -.2, .35, .3, { wrap:C.white, stripe:C.red, ribbon:C.green, scale:.72 }, a);
    put('tall', .78, -.55, -.3, { wrap:T, stripe:C.white, ribbon:C.red, scale:.95 }); put('prism', -1.35, 1.35, .5, { wrap:C.gold, stripe:C.red, ribbon:C.green, scale:.72 });
    put('ball', 1.65, .75, .2, { wrap:T, stripe:C.gold, ribbon:C.gold, scale:.72 }); put('cracker', .5, 1.45, -.18, { wrap:C.red, stripe:C.green, ribbon:C.gold, scale:.78 }); put('cube', -.4, 1.35, .7, { wrap:C.blue, stripe:C.white, ribbon:C.gold, scale:.5 });
    all.forEach((p, i) => J['present' + i] = p); g.userData.joints = J; g.userData.name = 'Presents'; return g;
  }

  // ------------------------------------------------------------------ ELF
  function elf({ hair = 0xc8541c, tunic = C.green, hammer = true } = {}) {
    seed = 97; const g = new THREE.Group(), J = {}, leather = 0x7a4a2a, sk = 0xf0b48e;
    for (const s of [-1, 1]) { // stripy socks and curly shoes
      const leg = group(s * .27, 1.0, 0); for (let i = 0; i < 5; i++) leg.add(mesh(loft([[-.72 + i * .16, .15 + i * .008], [-.56 + i * .16, .155 + i * .008]], 8, 0), i % 2 ? C.white : C.red));
      leg.add(mesh(loft([[-1.0, .19, .22], [-.86, .21, .23], [-.68, .19, .19]], 8, .008), C.deepGreen), mesh(loft([[-.72, .24], [-.63, .23]], 8, .015), C.red),
        mesh(tube([[0, -.88, .05], [s * .03, -.88, .32], [s * .05, -.84, .56], [s * .06, -.68, .7], [s * .06, -.54, .64], [s * .06, -.52, .55]], [[.2, .13], [.19, .12], [.13, .1], .085, .06, .015], 7, .008, V(0, 1, 0)), C.deepGreen), mesh(blob(s * .06, -.5, .53, .065, .065, .065, 0, 0), C.gold, { mat:shiny }));
      g.add(leg); J[s < 0 ? 'legR' : 'legL'] = leg; }
    const body = group(0, .92, 0); g.add(body); J.body = body;
    // tunic with a zigzag hem
    const n = 16, zig = (y, r, d) => Array.from({ length:n }, (_, i) => { const a = i / n * Math.PI * 2; return V(Math.sin(a) * r, y - (i % 2 ? d : 0), Math.cos(a) * r * .88); });
    body.add(mesh(skinRings([zig(.0, .66, .16), zig(.3, .58, 0), zig(.62, .52, 0), zig(.95, .43, 0), zig(1.12, .24, 0)]), tunic, { vary:.1 }));
    body.add(mesh(skinRings([zig(.98, .53, .15), zig(1.08, .4, 0), zig(1.17, .22, 0)]), C.red), mesh(loft([[.38, .585, .52], [.53, .57, .505]], 14, 0), C.brown));
    // leather apron with a pocket of tools
    const ap = [], az = y => .6 - y * .12; for (const [y, w] of [[.02, .33], [.3, .33], [.6, .29], [.86, .2]]) ap.push([V(-w, y, az(y) - .11), V(0, y, az(y)), V(w, y, az(y) - .11), V(w, y, az(y) - .16), V(0, y, az(y) - .06), V(-w, y, az(y) - .16)]);
    body.add(mesh(skinRings(ap), leather, { vary:.1 }), mesh(box(0, .19, .605, .36, .24, .05), 0x935c35), mesh(box(-.08, .36, .605, .045, .2, .035), C.gold), mesh(slab([[-.103, .46], [-.057, .46], [-.08, .53]], .59, .62), C.cream), mesh(box(.07, .35, .605, .04, .2, .03), 0xb8c0c8, { mat:shiny }), mesh(box(.07, .47, .605, .11, .08, .035), 0xb8c0c8, { mat:shiny }));
    // head
    const head = group(0, 1.12, 0); body.add(head); J.head = head;
    head.add(mesh(loft([[0, .22, .22], [.1, .46, .42], [.34, .58, .53], [.62, .57, .53], [.86, .48, .45]], 12, .012), m => m.z > .33 && m.y < .33 && Math.abs(m.x) > .2 ? 0xe88f78 : sk), mesh(blob(0, .4, .56, .085, .08, .12, 1, .04), 0xe88f78));
    head.add(mesh(loft([[.24, .3, .2, 0, -.3], [.5, .6, .36, 0, -.22], [.86, .55, .36, 0, -.16]], 11, .035), hair, { vary:.12 }));
    for (const s of [-1, 1]) { const M = p => s < 0 ? mirror(p) : p;
      head.add(mesh(blob(s * .22, .52, .485, .07, .095, .045, 1, 0), C.black, { mat:shiny }), mesh(blob(s * .22 + .022, .56, .525, .02, .024, .014, 0, 0), C.white), mesh(tube(M([[.12, .68, .5], [.22, .72, .485], [.33, .68, .43]]), [.02, .032, .015], 5, .003), hair));
      for (const [x, y] of [[.3, .37], [.37, .4], [.33, .31]]) head.add(mesh(blob(s * x, y, .53 - (x - .28) * .75, .016, .016, .012, 0, 0), 0xb5653f));
      const ear = group(s * .54, .45, 0, mesh(tube(M([[-.04, 0, 0], [.18, .08, -.02], [.4, .22, -.07], [.62, .42, -.14]]), [[.05, .12], [.05, .17], [.04, .11], [.008, .015]], 6, .006), sk), mesh(tube(M([[.04, .03, .05], [.18, .085, .035], [.36, .2, -.02]]), [[.015, .05], [.015, .09], [.01, .03]], 5, 0), 0xe88f78)); head.add(ear); J[s < 0 ? 'earR' : 'earL'] = ear;
      head.add(mesh(tube(M([[.42, .8, .26], [.5, .6, .24], [.5, .42, .2]]), [[.07, .1], [.06, .09], .012], 5, .012), hair)); }
    head.add(mesh(tube([[-.17, .245, .5], [-.08, .205, .535], [.05, .2, .54], [.19, .265, .495]], [.012, .02, .02, .012], 5, 0), 0x7c2f2a));
    // hat, with workshop goggles pushed up on the band
    const hat = group(0, .8, 0); hat.rotation.set(-.07, 0, .05); head.add(hat); J.hat = hat;
    hat.add(mesh(loft([[-.03, .56, .54], [.0, .62, .59], [.2, .61, .58], [.23, .54, .52]], 12, .008), C.red), mesh(tube([[0, .14, 0], [0, .42, 0], [-.05, .7, 0], [-.22, .92, -.02], [-.46, .96, -.02], [-.68, .8, 0], [-.8, .56, .03]], [.53, .46, .35, .25, .17, .1, .045], 9, .018), C.green, { vary:.1 }));
    const tip = group(-.81, .5, .03, mesh(blob(0, -.05, 0, .115, .115, .115, 1, .02), C.gold, { mat:shiny })); hat.add(tip); J.bobble = tip;
    for (const s of [-1, 1]) { const q = group(s * .19, .13, .6); q.rotation.set(Math.PI / 2 - .12, 0, 0); q.rotation.z = -s * .28; q.add(mesh(loft([[-.05, .16], [.07, .175]], 9, 0), 0xb87333, { mat:shiny }), mesh(loft([[.05, .135], [.085, .12]], 9, 0), 0x8fd8ee, { mat:shiny, vary:.18 })); hat.add(q); }
    hat.add(mesh(box(0, .13, .63, .1, .05, .05), 0xb87333, { mat:shiny }), mesh(loft([[.09, .628, .6], [.17, .628, .6]], 12, 0), C.brown));
    // arms hang down -y from shoulder and elbow, so posing is just rotation
    for (const s of [-1, 1]) { const k = s < 0 ? 'R' : 'L', up = group(s * .42, .95, 0), low = group(0, -.42, 0), hand = group(0, -.42, 0);
      up.add(mesh(tube([[0, .1, 0], [0, -.15, 0], [0, -.42, 0]], [.15, .175, .16], 8, .01), C.green, { vary:.1 }), low);
      low.add(mesh(blob(0, 0, 0, .158, .158, .158, 1, .01), C.green), mesh(tube([[0, 0, 0], [0, -.36, 0]], [.158, .185], 8, .008), C.green, { vary:.1 }), mesh(loft([[-.42, .19], [-.32, .205]], 8, .008), C.red), hand);
      hand.add(mesh(blob(0, -.13, .01, .125, .155, .12, 1, .04), sk), mesh(tube([[-s * .06, -.05, .07], [-s * .1, -.13, .14], [-s * .05, -.2, .16]], [.05, .05, .035], 5, .003), sk)); body.add(up); J['arm' + k] = up; J['fore' + k] = low; J['hand' + k] = hand; }
    J.armR.rotation.set(-.1, 0, -.95); J.foreR.rotation.set(-.3, 0, -1.75); J.armL.rotation.set(.1, 0, .5); J.foreL.rotation.set(-.35, 0, -.25);
    const ham = group(0, -.14, .02, mesh(tube([[0, 0, -.32], [0, 0, .62]], [.04, .045], 6, .003, V(0, 1, 0)), 0xb07a45), mesh(box(0, 0, .66, .17, .5, .18), 0xaeb6bf, { mat:shiny }), mesh(box(0, .27, .66, .21, .08, .22), 0x8f98a3, { mat:shiny }), mesh(box(0, -.27, .66, .21, .08, .22), 0x8f98a3, { mat:shiny })); ham.rotation.x = 1.0; if (hammer) { J.handR.add(ham); J.hammer = ham; }
    g.userData.joints = J; g.userData.name = 'Elf'; return g;
  }

  // ------------------------------------------------------------------ WORKSHOP
  const beam = (a, b, w = .5, c = 0x5d4334, j = .035) => { const m = a.map((v, i) => (v + b[i]) / 2 + jit(j * 2)); return mesh(tube([a, m, b], [w * .72, w * .66, w * .72], 4, j, Math.abs(b[2] - a[2]) > Math.abs(b[1] - a[1]) + Math.abs(b[0] - a[0]) ? V(0, 1, 0) : V(0, 0, 1)), c, { vary:.12 }); };
  function fence(n = 3) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { g.add(beam([i * 1.7, 0, 0], [i * 1.7 + jit(.1), 1.35 + jit(.1), 0], .3), mesh(loft([[1.32, .2], [1.42, .25], [1.52, .12]], 7, .02), C.white)); g.children[g.children.length - 1].position.x = i * 1.7;
      if (i < n - 1) for (const y of [.55, 1.02]) g.add(beam([i * 1.7 - .1, y + jit(.08), .1], [i * 1.7 + 1.8, y + jit(.08), .1], .2)); } return g; }
  function workshop(open = true) {
    seed = 113; const g = new THREE.Group(), J = {}, wall = 0xa82a30, wall2 = 0x8f2028, wood = 0x5d4334, stone = 0x7d7f8a, bulbs = [];
    const warm = new THREE.MeshStandardMaterial({ vertexColors:true, flatShading:true, emissive:0xffb347, emissiveIntensity:.75, side:THREE.DoubleSide }), add = (...m) => g.add(...m);
    const W = 4.5, D = 4, slope = .89, roofY = x => 12 - Math.abs(x) * slope;
    // boarded walls; the boards over the door start higher, which leaves a real doorway
    const boards = (n, fn) => { for (let i = 0; i < n; i++) { const t = fn(i); if (t) add(mesh(t, i % 2 ? wall : wall2, { vary:.05 })); } };
    for (const z of [D, -D]) boards(12, i => { const x0 = -W + i * .75, x1 = x0 + .72, door = z > 0 && x0 > -2.2 && x1 < 2.2, y0 = door ? 6.5 : .3, d = jit(.03); return slab([[x0, y0], [x1, y0], [x1, roofY(x1) - .05], [x0, roofY(x0) - .05]], z - .12 + d, z + .12 + d); });
    for (const x of [-W, W]) boards(10, i => box(x + jit(.03), 4.15, -D + .4 + i * .8, .24, 7.7, .77));
    add(mesh([...box(-3.3, .17, D, 2.5, .36, .4), ...box(3.3, .17, D, 2.5, .36, .4), ...box(-W, .17, 0, .4, .36, 8.2), ...box(W, .17, 0, .4, .36, 8.2), ...box(0, .17, -D, 9.2, .36, .4)], stone, { vary:.12 }), mesh(box(0, .05, 0, 8.8, .1, 7.9), 0x8a6141));
    // the glow inside, a workbench, and a few finished presents
    const back = mesh(box(0, 4, -3.2, 8.4, 8, .1), 0xffcf8a, { mat:warm }); back.castShadow = false; add(back);
    add(mesh([...box(0, 1.7, -1.6, 4.6, .2, 1.5), ...box(-2, .85, -1.6, .25, 1.6, 1.2), ...box(2, .85, -1.6, .25, 1.6, 1.2)], 0x9a6a3e));
    [['cube', -1.3, C.green, C.red], ['tall', -.2, C.blue, C.gold], ['hatbox', 1.1, C.red, C.gold]].forEach(([k, x, a, b]) => { const p = present(k, { wrap:a, ribbon:b, scale:.9 }); p.position.set(x, 1.8, -1.6); add(p); });
    for (const x of [-W, W]) for (const z of [-D, D]) add(beam([x * 1.05, 0, z * 1.03], [x * 1.01, 7.95, z * 1.03], .62));
    add(beam([-4.6, 6.75, D + .22], [4.6, 6.8, D + .22], .42), beam([-2.35, 0, D + .2], [-2.3, 6.7, D + .2], .5), beam([2.35, 0, D + .2], [2.3, 6.7, D + .2], .5));
    // roof: boards with a thick, lumpy layer of snow
    const strip = (pts, c, j, zs) => mesh(skinRings(zs.map(z => pts.map(([x, y]) => V(x + jit(j), y + jit(j) - .12 * (1 - (z / 5) ** 2), z)))), c, { vary:.07 }), zs = [-4.8, -2.9, -1, 1, 3, 4.95];
    for (const s of [-1, 1]) add(strip([[0, 12.05], [s * 5.5, 12.05 - 5.5 * slope], [s * 5.5, 12.4 - 5.5 * slope], [0, 12.42]], wood, .015, zs), strip([[0, 12.4], [s * 2.8, 12.42 - 2.8 * slope], [s * 5.62, 12.38 - 5.62 * slope], [s * 5.72, 12.72 - 5.62 * slope], [s * 5.3, 13.0 - 5.3 * slope], [s * 2.8, 13.05 - 2.8 * slope], [0, 13.0]], C.white, .075, zs.map(z => z * 1.035)));
    for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1, x = s * (5.35 - (i >> 1) * .36 - rnd() * .1), l = .35 + rnd() * .75, y = 12.1 - Math.abs(x) * slope; add(mesh(loft([[y - l, .01, .01, x, 5.0], [y - l * .4, .07, .07, x, 5.0], [y + .1, .13, .13, x, 5.0]], 5, .005), 0xbfe4f7, { mat:shiny })); }
    // sign and round loft window
    const tex = new THREE.TextureLoader().load(SIGN); tex.encoding = THREE.sRGBEncoding;
    const board = group(0, 7.72, D + .42, mesh(box(0, 0, -.05, 6.3, 1.42, .14), 0x165c3a), mesh([...box(0, .74, 0, 6.6, .16, .28), ...box(0, -.74, 0, 6.6, .16, .28), ...box(-3.22, 0, 0, .16, 1.4, .28), ...box(3.22, 0, 0, .16, 1.4, .28)], wood), mesh(loft([[.8, 3.35, .2], [.98, 3.3, .24], [1.08, 2.9, .12]], 14, .035), C.white));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(6.1, 1.297), new THREE.MeshStandardMaterial({ map:tex, roughness:.8 })); face.position.z = .035; board.add(face); board.rotation.z = -.018; add(board); J.sign = board;
    const pane = (x, y, w, h) => { add(mesh(box(x, y, D + .17, w, h, .08), 0xffd58a, { mat:warm }), mesh([...box(x, y, D + .25, .11, h, .1), ...box(x, y, D + .25, w, .11, .1), ...box(x, y + h / 2, D + .24, w + .4, .24, .26), ...box(x, y - h / 2, D + .28, w + .5, .24, .4), ...box(x - w / 2, y, D + .24, .22, h, .24), ...box(x + w / 2, y, D + .24, .22, h, .24)], wood, { vary:.1 }), mesh(loft([[y - h / 2 + .1, w / 2 + .24, .2, x, D + .32], [y - h / 2 + .24, w / 2 + .08, .12, x, D + .3]], 10, .02), C.white), mesh(loft([[y + h / 2 + .1, w / 2 + .22, .16, x, D + .26], [y + h / 2 + .24, w / 2 + .04, .1, x, D + .25]], 10, .02), C.white)); };
    pane(-3.4, 4.0, 1.25, 1.7); pane(3.4, 4.0, 1.25, 1.7);
    const round = group(0, 9.85, D + .1); round.rotation.x = Math.PI / 2; round.add(mesh(loft([[0, .72], [.1, .72]], 10, 0), 0xffd58a, { mat:warm }), mesh(tube(Array.from({ length:11 }, (_, i) => [Math.sin(i / 5 * Math.PI) * .76, .12, Math.cos(i / 5 * Math.PI) * .76]), Array(11).fill(.13), 5, .01, V(0, 1, 0)), wood), mesh([...box(0, .14, 0, 1.4, .08, .1), ...box(0, .14, 0, .1, .08, 1.4)], wood)); add(round);
    // doors hang on hinges at the outer edge: rotate joints.doorL / doorR about y
    for (const s of [-1, 1]) { const dr = group(s * 2.08, .15, D + .12), c = -s;
      for (let i = 0; i < 3; i++) dr.add(mesh(box(c * (.34 + i * .68), 3.12, 0, .66, 6.1, .16), i % 2 ? 0x9c2830 : 0xb23138));
      dr.add(mesh([...box(c * 1.02, .3, .12, 2.0, .34, .14), ...box(c * 1.02, 5.95, .12, 2.0, .34, .14), ...box(c * 1.02, 3.0, .12, 2.0, .3, .14), ...box(c * .15, 3.1, .12, .28, 6, .14), ...box(c * 1.89, 3.1, .12, .28, 6, .14)], wood, { vary:.1 }), beam([c * .25, .4, .13], [c * 1.8, 2.9, .13], .24, wood, .01), beam([c * 1.8, .4, .11], [c * .25, 2.9, .11], .24, wood, .01), mesh(blob(c * 1.86, 3.35, .28, .12, .12, .12, 1, 0), C.gold, { mat:shiny }));
      const wr = group(c * 1.02, 4.5, .24, mesh(tube(Array.from({ length:13 }, (_, i) => [Math.sin(i / 6 * Math.PI) * .5, Math.cos(i / 6 * Math.PI) * .5, 0]), Array(13).fill(.17), 6, .045), C.green, { vary:.14 })); for (let i = 0; i < 6; i++) wr.add(mesh(blob(Math.sin(i * 1.05 + .4) * .5, Math.cos(i * 1.05 + .4) * .5, .17, .07, .07, .07, 0, 0), i % 2 ? C.gold : C.red, { mat:shiny })); const bw = ribbonBow(C.red, 1.1); bw.position.set(0, -.55, .16); bw.rotation.x = .5; wr.add(bw); dr.add(wr);
      dr.rotation.y = s * (s < 0 ? -1.15 : 1.0) * -1 * s; add(dr); J[s < 0 ? 'doorR' : 'doorL'] = dr; }
    J.doorR.rotation.y = open ? -1.15 : 0; J.doorL.rotation.y = open ? .95 : 0; g.userData.warm = warm; g.userData.bulbs = bulbs;
    // side shed
    for (let i = 0; i < 5; i++) add(mesh(slab([[4.6 + i * .74, .3], [5.31 + i * .74, .3], [5.31 + i * .74, 5.75 - (i + 1) * .3], [4.6 + i * .74, 5.75 - i * .3]], 2.3, 2.52), i % 2 ? wall : wall2, { vary:.05 }), mesh(slab([[4.6 + i * .74, .3], [5.31 + i * .74, .3], [5.31 + i * .74, 5.75 - (i + 1) * .3], [4.6 + i * .74, 5.75 - i * .3]], -3.4, -3.2), wall, { vary:.05 }));
    for (let i = 0; i < 7; i++) add(mesh(box(8.25, 2.25, -2.95 + i * .82, .22, 4, .79), i % 2 ? wall : wall2, { vary:.05 }));
    add(beam([8.4, 0, 2.5], [8.25, 4.4, 2.5], .5), beam([8.4, 0, -3.3], [8.25, 4.4, -3.3], .5), beam([4.9, .5, 2.62], [8.1, 1.2, 2.62], .3), beam([4.9, 3.9, 2.62], [8.1, 3.3, 2.62], .3), beam([5.0, .6, 2.6], [8.1, 3.3, 2.6], .28));
    const z2 = [-3.8, -1.6, .8, 3.0]; add(strip([[4.4, 5.9], [8.9, 4.05], [8.9, 4.32], [4.4, 6.2]], wood, .015, z2), strip([[4.4, 6.15], [6.6, 5.3], [9.0, 4.28], [9.08, 4.62], [6.7, 5.8], [4.4, 6.75]], C.white, .06, z2.map(z => z * 1.04)));
    for (let i = 0; i < 4; i++) { const x = 5.6 + i * .85, y = 6.0 - (x - 4.4) * .41, l = .3 + rnd() * .5; add(mesh(loft([[y - l, .01, .01, x, 3.02], [y, .1, .1, x, 3.02]], 5, .004), 0xbfe4f7, { mat:shiny })); }
    // stone chimney with puffs of smoke
    for (let i = 0; i < 14; i++) for (const s of [-1, 1]) add(mesh(loft([[i * .97 + .02, .5, 1.1], [i * .97 + .1, .55, 1.16], [i * .97 + .84, .55, 1.16], [i * .97 + .94, .5, 1.1]].map(([y, rx, rz]) => [y, rx * (i % 2 ? 1 : 1 + s * .28), rz, -5.05 + s * .42 + (i % 2 ? 0 : -.09), -1.2 + jit(.012)]), 4, .025), [stone, 0x6c6e79, 0x8d8f99][(i + (s > 0)) % 3], { vary:.14 }));
    add(mesh(box(-5.05, 6.8, -1.2, 1.3, 13.4, 1.3), 0x4c4e57), mesh(loft([[13.75, 1.15, 1.05, -5.05, -1.2], [13.95, 1.2, 1.1, -5.05, -1.2], [14.2, .85, .8, -5.05, -1.2]], 9, .06), C.white));
    const puffs = Array.from({ length:5 }, (_, i) => { const p = mesh(blob(0, 0, 0, .6, .55, .6, 1, .09), 0xd9dce4); p.castShadow = false; add(p); return p; }); J.smoke = puffs;
    // lights along the gable and shed, using the same strings as the fairy lights
    [[[-5.35, 7.2, 5.08], [-2.7, 9.55, 5.08]], [[-2.7, 9.55, 5.08], [0, 11.85, 5.08]], [[0, 11.85, 5.08], [2.7, 9.55, 5.08]], [[2.7, 9.55, 5.08], [5.35, 7.2, 5.08]], [[4.9, 5.6, 3.1], [8.85, 4.0, 3.1]]].forEach(([a, b], i) => { const l = lightString(a, b, i > 3 ? .4 : .3, i > 3 ? 6 : 5, i * 5 % 7); l.userData.bulbs.forEach(q => q.bulb.scale.setScalar(1.15)); add(l); bulbs.push(...l.userData.bulbs); });
    // snow drifts, candy canes and fences
    add(mesh(loft([[0, 2.0, 1.0, -3.6, 4.6], [.35, 1.5, .7, -3.6, 4.5], [.55, .6, .3, -3.6, 4.45]], 11, .06), C.white), mesh(loft([[0, 2.5, 1.0, 5.9, 3.2], [.4, 1.9, .7, 5.9, 3.1], [.65, .8, .3, 5.9, 3.0]], 11, .06), C.white));
    const props = group(0, 0, 0); add(props); J.props = props;
    for (const s of [-1, 1]) { const c = candyCane(4.1, .24); c.position.set(s * 3.5, 0, 6.6); if (s < 0) c.rotation.y = Math.PI; c.rotation.z = -.06; props.add(c); const m = mesh(loft([[0, .7], [.2, .5], [.3, .2]], 9, .04), C.white); m.position.copy(c.position); props.add(m); }
    const f1 = fence(3), f2 = fence(3); f1.position.set(-8.3, 0, 6.2); f1.rotation.y = -.12; f2.position.set(5.0, 0, 6.5); f2.rotation.y = .15; props.add(f1, f2);
    g.userData.update = t => { twinkle(bulbs, t); puffs.forEach((p, i) => { const u = (t * .16 + i / 5) % 1; p.position.set(-5.05 + Math.sin(u * 5 + i) * .3 - u * 1.6, 14.1 + u * 3.6, -1.2); p.scale.setScalar(Math.max(.001, Math.sin(Math.min(1, u * 1.15) * Math.PI) * (.6 + u * .9))); p.rotation.y = i + t * .3; }); };
    g.userData.joints = J; g.userData.name = 'Workshop'; g.userData.view = .335; return g;
  }
  // ------------------------------------------------------------------ SLEIGH
  // userData.seat: where a sitting driver goes. userData.hitch: the two points reins and traces tie to.
  function sleigh() {
    seed = 131; const g = new THREE.Group(), J = {}, paint = 0xc01824, W = 1.85, bulbs = [], add = (...m) => g.add(...m), G = { mat:shiny, vary:.06 };
    // side panels, station by station from the tail: [z, bottom, top]
    const S = [[-3.45, 3.0, 5.15], [-3.15, 2.0, 5.05], [-2.6, 1.4, 4.75], [-1.7, 1.12, 4.05], [-.6, 1.08, 3.25], [.5, 1.08, 2.75], [1.4, 1.1, 2.72], [2.2, 1.3, 3.15], [2.8, 1.7, 3.75], [3.2, 2.3, 4.25], [3.42, 3.0, 4.55]];
    const at = (z, k) => { for (let i = 0; i < S.length - 1; i++) if (z <= S[i + 1][0]) { const t = (z - S[i][0]) / (S[i + 1][0] - S[i][0]); return S[i][k] + (S[i + 1][k] - S[i][k]) * t; } return S[S.length - 1][k]; };
    const sideX = (z, y) => W - .26 + .26 * (y - at(z, 1)) / (at(z, 2) - at(z, 1)); // panels lean outwards
    for (const s of [-1, 1]) {
      add(mesh(skinRings(S.map(([z, lo, hi]) => { const m = (lo + hi) / 2 + jit(.06); return [[W - .26, lo], [W - .13, m], [W, hi], [W - .12, hi], [W - .25, m], [W - .38, lo]].map(([x, y]) => V(s * x, y, z)); })), paint, { vary:.1 }));
      add(mesh(tube(S.map(([z, , hi]) => [s * (W - .05), hi, z]).concat([[s * (W - .05), 4.72, 3.72], [s * (W - .05), 4.5, 4.05], [s * (W - .05), 4.12, 4.0], [s * (W - .05), 3.98, 3.72], [s * (W - .05), 4.2, 3.58]]), S.map(() => .12).concat([.12, .115, .1, .085, .05]), 6, .008), C.gold, G));
      add(mesh(tube(S.slice(1).map(([z, lo]) => [s * (W - .27), lo, z]), S.slice(1).map(() => .07), 5, .004), C.gold, G));
      // hot-rod flames
      const tongue = (z0, y0, y1, z1, ty, lift) => { const L = [], n = 5; for (let i = 0; i <= n; i++) { const t = i / n, z = z0 + (z1 - z0) * t, c = (y0 + y1) / 2 * (1 - t) + ty * t + Math.sin(t * Math.PI) * lift, h = (y1 - y0) / 2 * Math.pow(1 - t, .75); L.push([V(s * (sideX(z, c + h) + .035), c + h, z), V(s * (sideX(z, c - h) + .035), c - h, z)]); }
        const t = []; for (let i = 0; i < n; i++) t.push([L[i][0], L[i][1], L[i + 1][0]], [L[i][1], L[i + 1][1], L[i + 1][0]]); return t; };
      const hot = m => m.z > 2.1 ? 0xffe04a : m.z > 1.1 ? 0xffc02a : m.z > .1 ? 0xff9a1f : 0xf4701a, nose = [2.3, 2.6, 2.9, 3.15, 3.36].map(z => [at(z, 1) + .09, at(z, 2) - .14].map(y => V(s * (sideX(z, y) + .035), y, z)));
      const front = []; for (let i = 0; i < 4; i++) front.push([nose[i][0], nose[i][1], nose[i + 1][0]], [nose[i][1], nose[i + 1][1], nose[i + 1][0]]);
      add(mesh([...front, ...tongue(2.3, 1.46, 1.92, -.5, 1.62, -.1), ...tongue(2.3, 1.92, 2.5, -1.7, 2.5, -.2), ...tongue(2.3, 2.5, 3.08, .1, 2.62, -.18)], hot, { mat:shiny, vary:.08 }));
      // runner with a big curl, and struts
      const x = s * 1.5;
      add(mesh(tube([[x, .62, -4.35], [x, .26, -3.9], [x, .13, -3.2], [x, .12, -.5], [x, .12, 2.2], [x, .2, 3.2], [x, .52, 4.0], [x, 1.1, 4.55], [x, 1.8, 4.7], [x, 2.35, 4.4], [x, 2.45, 3.98], [x, 2.15, 3.78], [x, 1.92, 4.0]], [.07, .1, .12, .12, .12, .12, .12, .115, .11, .1, .09, .075, .05], 6, .005), C.gold, G));
      for (const [z, l] of [[-2.3, .25], [-.2, 0], [1.9, -.2]]) add(mesh(tube([[x, .15, z + l], [x * 1.03, .62, z + l * .3], [x * .98, at(z, 1) + .12, z]], [.1, .075, .11], 6, .006), C.gold, G));
      add(mesh(tube([[x, .15, -1.95], [x, .75, -1.2], [x, .15, -.35]], [.06, .06, .06], 5, 0), C.gold, G), mesh(tube([[x, .15, -.05], [x, .75, .8], [x, .15, 1.65]], [.06, .06, .06], 5, 0), C.gold, G));
      // lanterns on the front corners
      const lan = group(s * (W - .1), 3.9, 2.75, mesh(tube([[0, -.35, 0], [0, .12, .02]], [.05, .05], 5, 0), C.gold, G), mesh([...loft([[.1, .2], [.16, .22]], 6, 0), ...loft([[.62, .24], [.72, .2], [.88, .05]], 6, 0)], C.gold, G), mesh(loft([[.16, .15], [.62, .17]], 6, 0), 0xffe39a, { mat:new THREE.MeshStandardMaterial({ vertexColors:true, flatShading:true, emissive:0xffa62b, emissiveIntensity:.8 }) }));
      for (let i = 0; i < 6; i++) lan.add(mesh(box(Math.sin(i / 3 * Math.PI) * .185, .39, Math.cos(i / 3 * Math.PI) * .185, .035, .48, .035), C.gold, G));
      add(lan); J[s < 0 ? 'lampR' : 'lampL'] = lan;
      // twinkling bulbs along the rim, using the fairy lights
      [[-3.1, -1.4], [-1.4, .5], [.5, 2.2]].forEach(([a, b], i) => { const l = lightString([s * (W + .1), at(a, 2) - .1, a], [s * (W + .1), at(b, 2) - .1, b], .16, 4, i * 4 + (s > 0 ? 2 : 0)); l.userData.bulbs.forEach(q => { q.bulb.scale.setScalar(.62); }); add(l); bulbs.push(...l.userData.bulbs); });
    }
    for (const z of [-2.3, -.2, 1.9]) add(mesh(tube([[-1.5, .62, z], [0, .7, z], [1.5, .62, z]], [.06, .06, .06], 5, 0), C.gold, G));
    // tub: one long curved board from the tail, along the floor and up the front
    const T = [[-3.4, 5.0], [-3.38, 3.1], [-3.08, 2.1], [-2.55, 1.48], [-1.7, 1.2], [-.6, 1.16], [.5, 1.16], [1.4, 1.18], [2.15, 1.38], [2.72, 1.78], [3.1, 2.38], [3.32, 3.1], [3.36, 4.4]];
    add(mesh(skinRings(T.map(([z, y], i) => { const a = T[Math.max(0, i - 1)], b = T[Math.min(T.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nz = -(b[1] - a[1]) / l * .1, ny = (b[0] - a[0]) / l * .1, w = Math.min(W - .1, sideX(Math.max(-3.44, Math.min(3.41, z)), y) - .06);
      return [V(-w, y, z), V(0, y + jit(.02), z), V(w, y, z), V(w, y + ny, z + nz), V(0, y + ny, z + nz), V(-w, y + ny, z + nz)]; })), 0xa3121f, { vary:.1 }));
    add(mesh(tube([[-W + .05, 5.13, -3.45], [0, 5.42, -3.5], [W - .05, 5.13, -3.45]], [.12, .13, .12], 6, .006), C.gold, G), mesh(tube([[-W + .05, 4.5, 3.4], [0, 4.66, 3.44], [W - .05, 4.5, 3.4]], [.11, .12, .11], 6, .006), C.gold, G));
    // buttoned green bench
    add(mesh(box(0, 1.68, -.75, 3.0, .75, 1.6), C.brown)); for (const x of [-1.02, 0, 1.02]) add(mesh(blob(x, 2.12, -.65, .56, .24, .86, 1, .03), C.green, { vary:.1 }), mesh(blob(x, 3.0, -1.5, .56, .95, .26, 1, .03), C.green, { vary:.1 }), mesh(blob(x, 3.15, -1.24, .06, .06, .04, 0, 0), C.gold, G));
    add(mesh(box(0, 2.8, -1.68, 3.15, 2.6, .16), C.brown), mesh(tube([[-1.6, 4.1, -1.66], [0, 4.28, -1.68], [1.6, 4.1, -1.66]], [.1, .11, .1], 6, .005), C.gold, G));
    // the load
    const load = group(0, 1.55, -2.5); add(load); J.load = load;
    const put = (k, x, y, z, r, o, tilt = 0) => { const p = present(k, o); p.position.set(x, y, z); p.rotation.set(tilt, r, 0); load.add(p); return p; };
    J.sack = put('sack', -.35, .75, 0, .3, { wrap:0x8f5a2e, ribbon:C.gold, stripe:0xa9713d, scale:1.12 }); J.sack.scale.z *= .5;
    put('cube', 1.02, .85, .02, .06, { wrap:C.blue, ribbon:C.gold, scale:1.0, bow:false }); put('hatbox', 1.02, 1.91, .02, 0, { wrap:C.white, stripe:C.green, ribbon:C.red, scale:.62, bow:false }); put('cube', 1.02, 2.51, .02, .5, { wrap:C.gold, ribbon:C.red, scale:.6 });
    put('guitar', -1.0, 1.45, -.38, .1, { wrap:0x7b3fa0, ribbon:C.gold, stripe:C.gold, scale:.85 }, -.04);
    put('tall', -.2, 2.62, -.02, .4, { wrap:C.red, ribbon:C.white, stripe:C.white, scale:.62 }, .12);
    // number plate on the back
    const tx = new THREE.TextureLoader().load(PLATE); tx.encoding = THREE.sRGBEncoding; const plate = group(0, 3.55, -3.52, mesh(box(0, 0, .02, 1.86, .5, .06), C.black)); const fc = new THREE.Mesh(new THREE.PlaneGeometry(1.78, .417), new THREE.MeshStandardMaterial({ map:tx, roughness:.6 })); fc.rotation.y = Math.PI; fc.position.z = -.025; plate.add(fc); add(plate); J.plate = plate;
    g.userData.bulbs = bulbs; g.userData.seat = [0, 1.62, -.55]; g.userData.hitch = [[-.7, 3.0, 3.5], [.7, 3.0, 3.5]];
    g.userData.update = t => { twinkle(bulbs, t); }; g.userData.joints = J; g.userData.name = 'Sleigh'; g.userData.view = .62; return g;
  }
  // harness a reindeer: straps with bells. Trace points are on the joints body group.
  function harness(deer) {
    const b = deer.userData.joints.body, n = 13, ring = (z, rx, ry, y) => mesh(tube(Array.from({ length:n }, (_, i) => { const a = i / (n - 1) * Math.PI * 2; return [Math.sin(a) * rx, y + Math.cos(a) * ry, z]; }), Array(n).fill([.05, .1]), 5, .004, V(0, 0, 1)), C.darkRed), g = group(0, 0, 0, ring(.42, .63, .69, .03));
    for (const s of [-1, 1]) { g.add(mesh(tube([[s * .5, .25, .95], [s * .64, .1, .42], [s * .62, .08, -.4], [s * .5, .1, -1.15]], [.045, .045, .045, .045], 5, 0), C.darkRed)); for (const [y, z] of [[.42, .42], [.12, .42]]) g.add(mesh(blob(s * (y > .3 ? .54 : .69), y, z, .085, .085, .085, 1, 0), C.gold, { mat:shiny })); }
    b.add(g); deer.userData.joints.harness = g; return deer;
  }
  // a slack rope between two points, for reins and traces
  const rope = (a, b, sag = .25, r = .035, c = C.brown) => mesh(tube(Array.from({ length:9 }, (_, i) => { const u = i / 8; return a.map((v, k) => v + (b[k] - v) * u - (k === 1 ? sag * 4 * u * (1 - u) : 0)); }), Array(9).fill(r), 5, 0), c);
  // join everything that never moves on its own, so a model costs a handful of draw calls
  function optimise(root) {
    const keep = new Set([root]), skip = new Set((root.userData.bulbs || []).map(b => b.bulb)), pots = new Map(), gone = [];
    Object.values(root.userData.joints || {}).flat().flatMap(o => o && !o.isObject3D && typeof o === 'object' ? Object.values(o) : [o]).forEach(o => o && o.isObject3D && keep.add(o));
    skip.forEach(b => b.traverse(o => { o.castShadow = false; })); root.updateMatrixWorld(true);
    root.traverse(o => {
      if (!o.isMesh || keep.has(o) || o.material.map || !o.geometry.attributes.color) return;
      let p = o; while (p && !keep.has(p)) { if (skip.has(p)) return; p = p.parent; }
      const key = p.uuid + o.material.uuid + o.castShadow; if (!pots.has(key)) pots.set(key, { p, mat:o.material, cast:o.castShadow, list:[] });
      pots.get(key).list.push([o.geometry, p.matrixWorld.clone().invert().multiply(o.matrixWorld)]); gone.push(o);
    });
    gone.forEach(o => o.parent.remove(o));
    for (const { p, mat, cast, list } of pots.values()) {
      const n = list.reduce((s, [g]) => s + g.attributes.position.count, 0), P = new Float32Array(n * 3), K = new Float32Array(n * 3), v = V(0, 0, 0); let i = 0;
      for (const [g, m] of list) { const a = g.attributes.position; for (let k = 0; k < a.count; k++) v.fromBufferAttribute(a, k).applyMatrix4(m).toArray(P, i + k * 3); K.set(g.attributes.color.array, i); i += a.count * 3; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = true; p.add(m);
    }
    return root;
  }
  // poses
  function sit(s) { const J = s.userData.joints, aim = (o, x, y, z) => o.quaternion.setFromUnitVectors(V(0, 1, 0), V(x, y, z).normalize());
    J.legL.rotation.set(-1.32, .16, 0); J.legR.rotation.set(-1.32, -.16, 0); J.body.rotation.x = -.05; J.armL.rotation.set(-.5, .55, 0); aim(J.foreL, -.25, .12, .9); return s; }
  return { santa, tree, reindeer, candyCanes, snowman, fairyLights, workshop, elf, presents, sleigh, candyCane, lightString, twinkle, present, KINDS, fence, harness, rope, sit, optimise,
    kit:{ C, V, mesh, loft, tube, blob, box, slab, skinRings, group, beam, ribbonBow, matte, shiny, glow, jit, rnd, reseed:n => { seed = n; } } };
})();
