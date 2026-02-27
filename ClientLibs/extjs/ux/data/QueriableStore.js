
/**
* 向store中添加了用linq语句查询的能力.
*@class Ext.ux.data.QueriableStore
*@extends Ext.data.Store
*/
Ext.define("Ext.ux.data.QueriableStore", {

    extend: "Ext.data.Store"

    /*
    * @private
    //    */
    //    , toArray: function () {
    //        var arr = [];
    //        this.each(function (rec) {
    //            arr.push(rec.data);
    //        });
    //        return arr;
    //    }

    /*
    *Override 
    */
    //    , clearData: function (isLoad) {
    //        var me = this;
    //        //me.realData.clear();

    //        this.callParent(arguments);
    //    }

    /**
    * 新增函数，通过Linq语法查询语句查询
    * @method linqQuery
    * @param {String} qstr Linq语句, 比如' from sysmenu in $0 where sysmenu.NodeLevel == 1 select sysmenu' 
    * @return {Array} 查询的结果,有数据则是数组,无则是null
    */
    , linqQuery: function (qstr) {
        var queryable = new jsinq.Query(qstr);
        var arr = this.ztaSnapshot;
        queryable.setValue(0, new jsinq.Enumerable(arr));
        var result = queryable.execute();
        var count = result.count();
        var ret = result.toArray();
        return ret;
    }
});