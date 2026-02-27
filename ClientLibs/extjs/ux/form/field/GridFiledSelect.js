Ext.define('Ext.ux.form.GridFieldSelect', {
    extend: 'Ext.form.field.Display',
    alias: 'widget.gridfieldselect',

    require: [
    'Ext.grid.Panel'
    ],

    _grid: null,

    selType: 'rowmodel',

    _contentId: null,

    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        if (!me.gridConfig) {
            throw new Error('gridConfig can not be null!');
        }
        var gridConfig = me.gridConfig;
        me._contentId = me.gridConfig.renderTo || 'gridfieldselect-content-id';
        var width = gridConfig.width || 200;
        var height = gridConfig.height || 200;
        var value = '<div id="' + me._contentId + '" style="width:' + width + ';height:' + height + '"></div>'
        me.setValue(value);
    },

    getSubmitValue: function () {
        var me = this;
        var value = [];
        me._grid.getSelectionModel().getSelection( ).forEach(function (record) {
            value.push(record.data);
        });
        return value;
       
    },
    setSubmitValue: function (value) {
        var me = this;
        if (Ext.isArray(value)) {
        	for(var i = 0;i < value.length;i++ ){
           	 var selectModel = me._grid.getStore().getById(value[i].id);
           	 me._grid.getSelectionModel().select(selectModel,true);
        	}
        }
    },
    onRender: function () {
        this.callParent(arguments);

        this.initGrid();
    },

    initGrid: function () {
        var me = this;
        me.gridConfig = Ext.merge(me.gridConfig, {
            renderTo: document.getElementById(me._contentId)
        });
        me._grid = new Ext.grid.Panel(me.gridConfig);
    },

    reset: function () {
        this._grid.getStore().removeAll();
    }
    
//    destroy : function() {
//    	var me = this;
//        this.callParent();
//        
//        if(me._grid != null){
//        	me._grid.destroy();
//        }
//  
//    }
});