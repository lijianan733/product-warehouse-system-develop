/**
 * @Dick 2017/5/25
 */

//扩展TreeStore实现支持分页功能
Ext.define("Ext.ux.data.PagingTreeStore", {
    extend: "Ext.data.TreeStore",
    alias: 'store.pagingtree',
    pageSize: 20,
    onProxyLoad: function(operation) {
        var me = this,
            resultSet = operation.getResultSet(),
            successful = operation.wasSuccessful(),
            records = operation.getRecords(),
            node = operation.node;

        me.loading = false;
        node.set('loading', false);
        if (resultSet) {
            me.treeTotalCount = resultSet.total;
        }
        if (successful) {
            if (!me.clearOnLoad) {
                records = me.cleanRecords(node, records);
            }
            records = me.fillNode(node, records);
        }
        // The load event has an extra node parameter
        // (differing from the load event described in AbstractStore)
        /**
         * @event load
         * Fires whenever the store reads data from a remote data source.
         * @param {Ext.data.TreeStore} this
         * @param {Ext.data.NodeInterface} node The node that was loaded.
         * @param {Ext.data.Model[]} records An array of records.
         * @param {Boolean} successful True if the operation was successful.
         */
            // deprecate read?
        me.fireEvent('read', me, operation.node, records, successful);
        me.fireEvent('load', me, operation.node, records, successful);
        //this is a callback that would have been passed to the 'read' function and is optional
        Ext.callback(operation.callback, operation.scope || me, [records, operation, successful]);
    },
    getTotalCount: function() {
        return this.treeTotalCount || 0;
    }
})