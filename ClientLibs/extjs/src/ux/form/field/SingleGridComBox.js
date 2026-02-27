Ext.define("Ext.ux.form.field.SingleGridComBox",{
	extend : "Ext.form.field.GridComboBox",
	alias : 'widget.singlegridcombo',
	
	
	getSingleValue: function () {
		var me = this;
        var value = this.value;
        var arr = [];
        Ext.Object.each(value, function (k, v) {
            if (this.hasOwnProperty(k)) {
            	if(!Ext.isEmpty(me.valueField))
                arr.push(v[me.valueField]);
            }
        }, value);
        if (this.multiSelect) {
            return arr;
        } else {
            if (arr.length == 0)
                return null;
            return arr[0];
        }
    },
    //这里传进来的是valueField的值
    setSingleValue: function(value){
    	var me = this;
        
        var index = me.store.find(me.valueField,value,0,false,false,true); 
        if(!Ext.isEmpty(index) && index != -1){
	        value = me.store.getAt(index).data;
	        
	        me.setValue(value);
        }
    }
});