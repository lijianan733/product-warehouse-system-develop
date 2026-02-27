/**
 * Created by nan on 2020/11/26
 * 在store中统一添加对本地数据修改添加的同步处理，record的操作，会直接影响到proxy.data
 *
 */
Ext.define('Ext.ux.override.Store', {
    override: 'Ext.data.Store',
    onProxyWrite: function (operation) {
        var me = this,
            success = operation.wasSuccessful(),
            records = operation.getRecords();

        switch (operation.action) {
            case 'create':
                me.onCreateRecords(records, operation, success);
                break;
            case 'update':
                me.onUpdateRecords(records, operation, success);
                break;
            case 'destroy':
                me.onDestroyRecords(records, operation, success);
                break;
        }
/*
        me.syncProxyData(operation.action, records);
*/
        if (success) {
            me.fireEvent('write', me, operation);
            me.fireEvent('datachanged', me);
            me.fireEvent('refresh', me);
        }

        Ext.callback(operation.callback, operation.scope || me, [records, operation, success]);
    },
    /**
     * 同步数据到proxy中的data,
     * 用于保存本地数据
     */
    syncProxyData: function (action, records) {
        var store = this;
        var proxy = store.proxy;
        var proxyData = proxy.data;
        try {
            if (proxy.type == 'memory' || proxy.type == 'pagingmemory') {
                
                switch (action) {
                    case 'create':
                        for (var i = 0; i < records.length; i++) {
                            proxyData.push(records[i].getData());
                        }
                        break;
                    case 'update':
                        for (var i = 0; i < records.length; i++) {
                            var index = records[i].index;
                            proxyData[index] = records[i].getData();
                        }
                        break;
                    case 'destroy':
                        //不能简单地直接删
                        var deleteIndex = [];
                        for (var i = 0; i < records.length; i++) {
                            var index = records[i].index;
                            deleteIndex.push(index);
                        }
                        //index
                        var newProxyData = proxyData.filter(function (item, index, proxyData) {
                            if (Ext.Array.contains(deleteIndex, index)) {
                            } else {
                                return item;
                            }
                        })
                        store.proxy.data = newProxyData;
                        store.load();
                        break;
                }
            }
        } catch (error) {
            console.log(error)
        }
        console.log(proxyData);
    },
    /**
     * 修改之前的正则模糊匹配为精确匹配 exactMatch为true
     * @param property
     * @param value
     * @param anyMatch
     * @param caseSensitive
     * @param exactMatch
     * @returns {(function(*): *)|boolean}
     */
    createFilterFn: function(property, value, anyMatch, caseSensitive, exactMatch=true) {
        if (Ext.isEmpty(value)) {
            return false;
        }
        value = this.data.createValueMatcher(value, anyMatch, caseSensitive, exactMatch);
        return function(r) {
            return value.test(r.data[property]);
        };
    }
})