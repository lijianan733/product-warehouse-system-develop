Ext.define("Ext.ux.form.SingleGridComBox",{
	extend : "Ext.form.field.GridComboBox",
	alias : 'widget.singlegridcombo',

    collapse: function() {
        if (this.isExpanded && !this.isDestroyed) {
            var me = this,
                openCls = me.openCls,
                picker = me.picker,
                doc = Ext.getDoc(),
                collapseIf = me.collapseIf,
                aboveSfx = '-above';
            if(this.isComboQuery){
                if(!picker.grid.down('toolbar').down('combo').isExpanded){
                    picker.hide();
                    me.isExpanded = false;

                }
            }else{
                picker.hide();
                me.isExpanded = false;
            }


            me.bodyEl.removeCls([openCls, openCls + aboveSfx]);
            picker.el.removeCls(picker.baseCls + aboveSfx);


            doc.un('mousewheel', collapseIf, me);
            doc.un('mousedown', collapseIf, me);
            Ext.EventManager.removeResizeListener(me.alignPicker, me);
            me.fireEvent('collapse', me);
            me.onCollapse();
        }
    },
    triggerBlur: function() {
        var picker = this.picker;
        if(this.isComboQuery){
            if (picker && picker.isVisible()) {
                if(!picker.grid.down('toolbar').down('combo').isExpanded){
                    picker.hide();
                }
            }
        }else{
            this.callParent(arguments);
            if (picker && picker.isVisible()) {
                    picker.hide();
            }
        }
        /*//this.callParent(arguments);
        if (picker && picker.isVisible()) {
            if(!picker.grid.down('toolbar').down('combo').isExpanded){
                picker.hide();
            }
        }*/
    },
    mimicBlur: function(e) {
        var me = this,
            picker = me.picker;
        // ignore mousedown events within the picker element
        if (!picker || !e.within(picker.el, false, true) && !me.isEventWithinPickerLoadMask(e)) {
            me.callParent(arguments);
        }
    },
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
        if(!Ext.isEmpty(value)){
            me.store.model.load(value,{
                success: function(record){
                    me.setValue(record.data);
                },
                failure: function(){
                    var index = me.store.find(me.valueField,value,0,false,false,true);
                    if(!Ext.isEmpty(index) && index != -1){
                        value = me.store.getAt(index).data;

                        me.setValue(value);
                    }
                }
            });
        }
    }
});