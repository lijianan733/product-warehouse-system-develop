/* File Created: 四月 5, 2012 */

Ext.define('Ext.ux.data.Linq', {
    dataSrc:[]
    /*
    * 
    */
    ,contructor: function () {
    }

    /*
    * @method 
    * 表达式计算
    * @param {string} expr 需要计算的表达式
    * @return {object} 返回各种类型的数据，包括数值，字符串，boolean，数组。 
    */
    , evaluate: function (expr) {
        var reg = /\s+/g,pat,exp,i,queryable,result;
        exp= expr.replace(reg, " ");
        for(i=0;i<dataSrc.length;i++){
            pat=new RegExp("in " + dataSrc[i].name);
            exp = exp.replace(pat, "in $" + i);
        }

        queryable = new jsinq.Query(qstr);

        for(i=0;i<dataSrc.length;i++){
            this.queryable.setValue(i, new jsinq.Enumerable(dataSrc[i].src));
        }

        result = this.queryable.execute().toArray();
        return result;
    }

    /*
    * @method
    * 添加数据源
    * @param {string} srcName 数据源名称
    * @param {object[]} source 数据源
    */
    , addDataSource: function (srcName, source) {
        this.dataSrc.push({name:srcName,idx:i,src:source});
    }
});