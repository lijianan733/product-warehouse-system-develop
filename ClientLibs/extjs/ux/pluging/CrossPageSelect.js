/**
 * @Description: 跨页选中
 * @author nan
 * @date 2024/5/10
 */
Ext.define('Ext.ux.pluging.CrossPageSelect', {
    extend: 'Ext.AbstractPlugin',
    alias: 'plugin.cross_page_select',
    selectedRecords: null,//记录选中记录
    init: function (grid) {
        var me = this;
        me.callParent(arguments);
        me.grid = grid;
        me.markSelected(me.grid);
    },
    /**
     * 标记选中
     */
    markSelected: function (grid) {
        grid.selectedRecords = new Ext.util.MixedCollection();
        grid.on('select', function (selectModel, record) {
            this.selectedRecords.add(record.getId(), record);
        });

        grid.on('deselect', function (selectModel, record) {
            this.selectedRecords.removeAtKey(record.getId());
        });
        //用于设置初始选中的记录
        var doSelect = function (grid) {
            var store = grid.store;
            var selectRecords = grid.selectedRecords;
            var idProperty = store.proxy.reader.getIdProperty();
            var records = [];
            for (var i = 0; i < selectRecords.length; i++) {
                var record = store.findRecord(idProperty, selectRecords.keys[i]);
                if (record) {
                    records.push(record);
                }
            }
            grid.getSelectionModel().select(records, false, grid.suppressSelectEvent);//不触发事件
        }
        grid.on('viewready', function (grid) {
            doSelect(grid);
        });
        grid.view.on('refresh', function (view) {
            doSelect(view.ownerCt);
        });
    }

});